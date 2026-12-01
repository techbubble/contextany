import Link from "next/link";
import { SITE } from "@/lib/config";
import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  const email = SITE.contactEmail;
  return (
    <LegalPage title="Terms of Service" updated={SITE.legalUpdated}>
      <p>
        These terms cover your use of {SITE.name} at {SITE.domain} (the &quot;service&quot;). By creating an account or using
        the service, you agree to them. If you do not agree, do not use the service.
      </p>

      <h2>1. What the service does</h2>
      <p>
        {SITE.name} hosts a public library of contexts, which are written instructions you can give to AI chats and agents.
        It also lets you keep your own contexts and share them through private links. {SITE.name} does not run AI models
        and is not responsible for how any AI product uses a context.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>You need to be at least 13 years old, and old enough to agree to these terms where you live.</li>
        <li>You sign in with a one-time code sent to your email. Keep access to that email secure.</li>
        <li>Your handle is public. Do not pick one that impersonates someone else or a brand.</li>
        <li>You are responsible for what happens under your account.</li>
      </ul>

      <h2>3. Your content</h2>
      <ul>
        <li>You own what you write. You give us permission to store, process and display it as needed to run the service for you.</li>
        <li>
          <strong>Private links.</strong> Each of your named contexts has a secret link. Anyone who has the link can read that
          context, including your About me and persona text. Share links carefully, and use &quot;Replace link&quot; if one leaks.
        </li>
        <li>Do not store passwords, API keys, financial account numbers or other secrets in contexts.</li>
      </ul>

      <h2>4. Publishing to the library</h2>
      <ul>
        <li>
          When you submit a context, we receive a one-time copy of its text. Your About me and persona text are never
          included. Later edits to your original do not change the submitted copy.
        </li>
        <li>
          If we approve it, you grant {SITE.name} a worldwide, royalty-free, perpetual, non-exclusive license to host, display,
          copy, adapt, distribute and let others use that copy. We credit it to your handle.
        </li>
        <li>
          Anyone may use published contexts with any AI tool, copy them into their own account, and change their copy.
        </li>
        <li>We review submissions for quality and safety. We may decline, edit for formatting, or remove any item at any time.</li>
        <li>Only submit content you have the right to share.</li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>Do not use the service to:</p>
      <ul>
        <li>publish content that is illegal, hateful, harassing, sexually explicit, or that promotes violence or self-harm;</li>
        <li>write contexts designed to make AI systems deceive, defraud, or harm people, or to get around their safety measures;</li>
        <li>share other people&apos;s personal information without their permission;</li>
        <li>infringe copyrights, trademarks or other rights;</li>
        <li>post spam, or scrape, overload or interfere with the service.</li>
      </ul>
      <p>We may remove content, limit features, or suspend accounts that break these rules.</p>

      <h2>6. Comments and likes</h2>
      <p>
        Comments are public and show your handle. Keep them relevant and respectful. You can delete your own comments, and
        we can remove any comment.
      </p>

      <h2>7. No professional advice</h2>
      <p>
        Library contexts are general guidance written for AI assistants. They are not medical, legal, financial or other
        professional advice. AI output can be wrong; check anything important yourself and consult a qualified professional
        where appropriate.
      </p>

      <h2>8. Disclaimers</h2>
      <p>
        The service is provided &quot;as is&quot; and &quot;as available,&quot; without warranties of any kind, including fitness for a
        particular purpose, accuracy or uninterrupted availability. We may change or discontinue features at any time.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the extent the law allows, {SITE.name} is not liable for indirect, incidental, special, consequential or punitive
        damages, or for lost data, profits or revenue. Our total liability for any claim relating to the service is limited
        to the greater of the amount you paid us in the 12 months before the claim or US $50.
      </p>

      <h2>10. Ending your account</h2>
      <p>
        You can stop using the service at any time and ask us to delete your account by emailing{" "}
        <a href={`mailto:${email}`}>{email}</a>. Approved library items stay published under the license in section 4, with
        attribution removed if you ask. We may suspend or close accounts that violate these terms.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may update these terms. If a change is significant, we will note it on the site before it takes effect. Continuing
        to use the service means you accept the updated terms.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions: <a href={`mailto:${email}`}>{email}</a>. See also our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
