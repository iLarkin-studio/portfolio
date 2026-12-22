import Link from "next/link";
import { identity } from "./profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <p>© 2026 {identity.name}, Bucharest · ILarkin S.R.L.</p>
        <Link href="/privacy">Privacy & cookie preferences</Link>
      </div>
    </footer>
  );
}
