import Link from "next/link";
import { SITE } from "@/lib/config";
import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  const email = SITE.contactEmail;
  return (
    <LegalPage title="Privacy Policy" updated={SITE.legalUpdated}>
      <p>
        This policy explains what {SITE.name} ({SITE.domain}) collects, why, and the choices you have. We collect only what we
        need to run the service, and we do not sell personal information.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account:</strong> your email address, handle and display name.</li>
        <li><strong>Your contexts:</strong> the About me, persona and named context text you write, and anything you submit to the library.</li>
        <li><strong>Activity:</strong> likes, comments, which library items you copy, and how many times each of your private links has been opened and when.</li>
        <li><strong>Sign-in codes:</strong> stored only as a one-way hash, and deleted after use or after 10 minutes.</li>
        <li><strong>Technical data:</strong> IP addresses are used briefly to limit abuse (rate limiting) and appear in our hosting provider&apos;s standard logs.</li>
        <li><strong>Analytics:</strong> Vercel Web Analytics records aggregate page views without cookies and without identifying you.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To sign you in, store your contexts and serve them through your links.</li>
        <li>To run the public library: show credits, likes, copy counts and comments, and moderate submissions.</li>
        <li>To keep the service secure and prevent spam and abuse.</li>
        <li>To email you sign-in codes. We do not send marketing email without asking first.</li>
      </ul>

      <h2>What is public</h2>
      <ul>
        <li>Your handle, display name, published library items, and comments.</li>
        <li>
          Your private contexts are not listed anywhere, but anyone with a context&apos;s secret link can read it, including your
          About me and persona text. You can replace a link at any time.
        </li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We use these providers to run the service. They process data on our behalf:</p>
      <ul>
        <li><strong>Vercel</strong>: hosting and analytics.</li>
        <li><strong>Neon</strong>: database.</li>
        <li><strong>Google (Gmail)</strong>: sending sign-in emails.</li>
      </ul>
      <p>
        When you paste a context link into an AI chat, that AI provider fetches and processes the context under its own
        privacy policy. We may also disclose information if the law requires it, or to protect people and the service.
      </p>

      <h2>Cookies</h2>
      <p>We use one essential cookie to keep you signed in. We do not use advertising or tracking cookies.</p>

      <h2>Retention and deletion</h2>
      <ul>
        <li>Your data is kept while your account is active.</li>
        <li>
          To delete your account and its contexts, email <a href={`mailto:${email}`}>{email}</a> from your account address. Deleted
          data is removed from our live database promptly and ages out of backups within 30 days.
        </li>
        <li>
          Approved library items are a separate copy and stay published, as described in the{" "}
          <Link href="/terms">Terms of Service</Link>; we remove your attribution if you ask.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, export or delete your personal information,
        or to object to how we process it. Email <a href={`mailto:${email}`}>{email}</a> and we will respond within 30 days.
      </p>

      <h2>Children</h2>
      <p>The service is not intended for children under 13, and we do not knowingly collect their information.</p>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit, and our providers encrypt it at rest. Do not put passwords, API keys or other secrets in
        contexts.
      </p>

      <h2>Changes</h2>
      <p>We will post updates here and change the date above. Significant changes will be noted on the site.</p>

      <h2>Contact</h2>
      <p><a href={`mailto:${email}`}>{email}</a></p>
    </LegalPage>
  );
}
