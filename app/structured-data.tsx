import { pageSchema } from "./seo";

export default function StructuredData({ path }: { path: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema(path)).replace(/</g, "\\u003c") }} />;
}
