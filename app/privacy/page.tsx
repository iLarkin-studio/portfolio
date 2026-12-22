import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../site-header";
import { email } from "../profile";
import ThemePreference from "./theme-preference";

export const metadata: Metadata = {
  title: "Privacy & cookie preferences | Igor Zhavoronkin",
  description: "How this portfolio uses browser storage, handles visits and contact, and lets you clear your theme preference.",
};

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader casePage />
      <main id="main-content" className="container case-page privacy-page" tabIndex={-1}>
        <Link className="case-link" href="/">← Back to portfolio</Link>
        <header className="case-page-heading">
          <h1>Privacy & cookie preferences</h1>
          <p className="case-page-summary">This portfolio uses browser storage only to remember your selected appearance. There are no advertising or analytics trackers in the portfolio application.</p>
        </header>
        <div className="case-reading">
          <section aria-labelledby="storage-title">
            <h2 id="storage-title">Browser storage</h2>
            <p>The website sets no application cookies. When you select a light or dark theme using the header control, your browser saves that choice locally under <code>ilarkin-theme</code>, so it can be restored on later visits. It stays there until you clear it or your browser removes it.</p>
            <p>Clear the setting here or in your browser’s site data settings. All portfolio content is available regardless of your choice.</p>
            <ThemePreference />
          </section>
          <section>
            <h2>Visits and hosting</h2>
            <p>The site is hosted on Vercel. Serving pages involves processing connection and request information, such as IP addresses, requested pages and browser details. The hosting platform may retain operational logs to deliver, secure and diagnose the site. See <a href="https://vercel.com/legal/privacy-policy">Vercel’s privacy policy</a> for information about its processing.</p>
          </section>
          <section>
            <h2>Contact and external sites</h2>
            <p>If you contact me by email, I receive the information you choose to send and use it to respond to your inquiry. LinkedIn and other external links open services with their own privacy policies. This portfolio currently has no contact form or job-description upload.</p>
          </section>
          <section>
            <h2>Privacy questions and requests</h2>
            <p>For questions about your information or to exercise applicable data protection rights, contact Igor Zhavoronkin at <a href={`mailto:${email}`}>{email}</a>.</p>
            <p>You may also contact your local data protection authority.</p>
          </section>
        </div>
      </main>
    </>
  );
}
