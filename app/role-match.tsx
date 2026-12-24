"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_TEXT } from "./role-match-limits";
import type { assessRole } from "./role-match-model";
import "./role-match.css";

export default function RoleMatch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const request = useRef<AbortController | null>(null);
  const contactRequested = useRef(false);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<"reading" | "comparing" | null>(null);
  const [result, setResult] = useState<ReturnType<typeof assessRole> | null>(null);

  function reset() {
    request.current?.abort();
    request.current = null;
    setText("");
    setError("");
    setBusy(null);
    setResult(null);
  }

  useEffect(() => {
    function clearOnHide() { reset(); dialog.current?.close(); }
    window.addEventListener("pagehide", clearOnHide);
    return () => { request.current?.abort(); window.removeEventListener("pagehide", clearOnHide); };
  }, []);

  useEffect(() => { if (result) { resultHeading.current?.focus({ preventScroll: true }); if (dialog.current) dialog.current.scrollTop = 0; } }, [result]);

  async function attach(file?: File) {
    if (!file) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setBusy("reading");
    setError("");
    setResult(null);
    try {
      const { readDescription } = await import("./role-match-files");
      const description = await readDescription(file, controller.signal);
      if (request.current === controller && !controller.signal.aborted) setText(description);
    } catch (failure) {
      if (request.current === controller && !controller.signal.aborted) setError(failure instanceof Error && /^(Choose|The Word|The description|No readable)/.test(failure.message) ? failure.message : "Unable to read this document. Try a different file or paste the description.");
    } finally { if (request.current === controller && !controller.signal.aborted) setBusy(null); }
  }

  async function compare() {
    if (busy) return;
    if (!text.trim()) {
      setError("Add a job description before comparing.");
      input.current?.focus();
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setError("");
    setBusy("comparing");
    try {
      const { assessRole } = await import("./role-match-model");
      if (!controller.signal.aborted) setResult(assessRole(text));
    } catch {
      if (!controller.signal.aborted) setError("Unable to load project evidence. Try comparing again.");
    } finally {
      if (!controller.signal.aborted) setBusy(null);
    }
  }

  return (
    <div className="role-match-entry">
      <div><h3>Hiring for a frontend role?</h3><p>Compare your job description with my documented project experience and explore relevant evidence and discussion points.</p></div>
      <button ref={trigger} className="button button-outline" type="button" onClick={() => { reset(); dialog.current?.showModal(); input.current?.focus(); }}>Compare experience</button>
      <dialog ref={dialog} className="role-match-dialog" aria-labelledby="match-title" onCancel={reset} onClose={() => { if (dialog.current?.open) return; reset(); if (contactRequested.current) { contactRequested.current = false; document.getElementById("contact")?.focus(); } else trigger.current?.focus(); }}>
        <header className="match-heading">
          <div><h2 id="match-title">Explore my fit for your role</h2><p>Find relevant public evidence and questions to discuss.</p></div>
          <button type="button" className="match-close" aria-label="Close role match" onClick={() => { reset(); dialog.current?.close(); }}>×</button>
        </header>
        <form hidden={Boolean(result)} onSubmit={event => { event.preventDefault(); void compare(); }}>
          <label htmlFor="match-description">Job description</label>
          <textarea ref={input} id="match-description" value={text} maxLength={MAX_TEXT} placeholder="Paste the requirements and preferred qualifications…" onChange={event => { request.current?.abort(); request.current = null; setBusy(null); setText(event.target.value); setResult(null); setError(""); }} aria-describedby="match-limits match-privacy" rows={6} />
          <div className="match-input-meta"><span id="match-limits">Up to 20,000 characters · TXT, PDF, DOCX (5 MB)</span><span>{text.length.toLocaleString("en-US")}/20,000</span></div>
          <label className="match-file">Attach a document<input aria-label="Attach a document" type="file" accept=".txt,.pdf,.docx" disabled={Boolean(busy)} onChange={event => { void attach(event.target.files?.[0]); event.target.value = ""; }} /></label>
          <p id="match-privacy" className="match-small">Text-based PDFs only. Text and files are processed in this browser and cleared when you close. <a href="/privacy">Privacy details</a></p>
          {busy && <p role="status">{busy === "reading" ? "Reading document…" : "Comparing experience…"}</p>}
          {error && <p role="alert" className="match-error">{error}</p>}
          <div className="match-actions"><button className="button button-primary" disabled={Boolean(busy)} type="submit">Compare experience</button><button className="button button-text" type="button" onClick={() => { reset(); input.current?.focus(); }}>Clear</button></div>
        </form>
        {result && <section className="match-results" aria-labelledby="match-result-title">
          <h3 ref={resultHeading} tabIndex={-1} id="match-result-title">Evidence comparison</h3>
          {result.meaningful ? <>
            <div className="match-score"><strong>{result.covered} / {result.criteria.length}</strong><span>description lines with related evidence</span></div>
            <progress aria-label="Description lines with related public evidence" value={result.covered} max={result.criteria.length} />
          </> : <p>There is too little detail for a meaningful count. Include several explicit requirements.</p>}
          <p className="match-small">A local keyword comparison counts each distinct nonempty description line (or sentence) once. A related topic may cover only part of a line. Required and preferred labels follow explicit headings or wording. Seniority, years, proficiency, context and unrecognized requirements need human review. This count cannot estimate hiring suitability.</p>
          {result.evidence.length > 0 && <div className="match-evidence"><h4>Related project evidence</h4>{result.evidence.slice(0, 3).map(item => <article key={item.label}><h5>{item.label}</h5><p>{item.text}</p><a href={item.href} onClick={reset}>{item.title} →</a></article>)}{result.evidence.length > 3 && <details><summary>More related evidence ({result.evidence.length - 3})</summary>{result.evidence.slice(3).map(item => <article key={item.label}><h5>{item.label}</h5><p>{item.text}</p><a href={item.href} onClick={reset}>{item.title} →</a></article>)}</details>}</div>}
          <div className="match-discussion"><h4>Discussion points</h4>{result.criteria.filter(item => !item.matched.length).slice(0, 2).map(item => <p key={item.line}><strong>{item.kind}</strong> · {item.line}</p>)}{result.criteria.every(item => item.matched.length) && <p>Verify the full requirements, seniority and depth of experience together.</p>}</div>
          <details><summary>All description lines ({result.criteria.length})</summary><ul className="match-criteria">{result.criteria.map(({ line, kind, matched }) => <li key={line}><strong>{kind} · {matched.length ? "Related topics" : "Needs discussion"}</strong><p>{line}</p>{matched.length > 0 && <small>{matched.map(topic => topic.label).join(", ")} · verify the full requirement</small>}</li>)}</ul></details>
          <div className="match-actions"><a className="button button-outline" href="#contact" onClick={() => { contactRequested.current = true; reset(); dialog.current?.close(); }}>Discuss the role</a><button type="button" className="button button-text" onClick={() => { reset(); requestAnimationFrame(() => input.current?.focus()); }}>Start again</button><button type="button" className="button button-text" onClick={() => { setResult(null); requestAnimationFrame(() => input.current?.focus()); }}>Edit description</button></div>
        </section>}
      </dialog>
    </div>
  );
}
