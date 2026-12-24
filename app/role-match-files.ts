import { MAX_FILE, MAX_TEXT } from "./role-match-limits";

export async function readDescription(file: File, signal: AbortSignal) {
  if (file.size > MAX_FILE) throw new Error("Choose a file up to 5 MB.");
  signal.throwIfAborted();
  let text: string;
  if (/\.txt$/i.test(file.name)) {
    text = await file.text();
  } else if (/\.docx$/i.test(file.name)) {
    const { unzipSync } = await import("fflate");
    const data = new Uint8Array(await file.arrayBuffer());
    signal.throwIfAborted();
    const zip = unzipSync(data, {
      filter: entry => entry.name === "word/document.xml" && entry.originalSize <= 2_000_000,
    });
    if (!zip["word/document.xml"]) throw new Error("The Word document could not be read. Paste the description instead.");
    const xml = new DOMParser().parseFromString(new TextDecoder().decode(zip["word/document.xml"]), "application/xml");
    if (xml.querySelector("parsererror")) throw new Error("The Word document is malformed. Paste the description instead.");
    const ns = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
    text = Array.from(xml.getElementsByTagNameNS(ns, "p"), paragraph => Array.from(paragraph.getElementsByTagNameNS(ns, "t"), node => node.textContent).join("")).join("\n");
  } else if (/\.pdf$/i.test(file.name)) {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
    const data = new Uint8Array(await file.arrayBuffer());
    signal.throwIfAborted();
    const task = pdfjs.getDocument({ data, disableFontFace: true, useSystemFonts: false, stopAtErrors: true });
    const abort = () => { void task.destroy().catch(() => undefined); };
    signal.addEventListener("abort", abort, { once: true });
    try {
      const pdf = await task.promise;
      signal.throwIfAborted();
      if (pdf.numPages > 30) throw new Error("Choose a PDF of up to 30 pages.");
      const pages: string[] = [];
      let length = 0;
      for (let number = 1; number <= pdf.numPages; number++) {
        signal.throwIfAborted();
        const page = await pdf.getPage(number);
        const content = await page.getTextContent();
        const extracted = content.items.map(item => "str" in item ? item.str + (item.hasEOL ? "\n" : " ") : "").join("");
        length += extracted.length;
        if (length > MAX_TEXT) throw new Error("The description exceeds 20,000 characters. Paste the relevant requirements instead.");
        pages.push(extracted);
      }
      text = pages.join("\n");
    } finally {
      signal.removeEventListener("abort", abort);
      if (!signal.aborted) await task.destroy();
    }
  } else {
    throw new Error("Choose a TXT, text-based PDF or DOCX file.");
  }
  signal.throwIfAborted();
  if (!text.trim() || !/[\p{L}\p{N}]/u.test(text)) throw new Error("No readable text found. For scanned PDFs, paste the job description instead.");
  if (text.length > MAX_TEXT) throw new Error("The description exceeds 20,000 characters. Paste the relevant requirements instead.");
  return text;
}
