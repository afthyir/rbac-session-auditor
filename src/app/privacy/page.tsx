export const metadata = { title: "Privacy notice - RBAC Session Auditor" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-6 text-sm leading-relaxed">
      <div className="space-y-2">
        <p className="eyebrow">Legal</p>
        <h1 className="text-3xl font-semibold tracking-tight">Privacy notice</h1>
        <p className="text-muted">Last updated: December 2026</p>
      </div>

      <p>
        This is a demo project. It is run by Afthy Irshath (&ldquo;afthyir&rdquo;), who is the data controller
        under the UK GDPR and the Data Protection Act 2018. Contact:{" "}
        <a href="mailto:contact@afthyir.co.uk" className="underline">contact@afthyir.co.uk</a>.
      </p>

      <h2 className="text-lg font-semibold">What is collected</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li><b>Account data:</b> your email address and a hashed password, stored by Supabase Auth.</li>
        <li><b>Role:</b> a role (guest, engineer or admin) linked to your account.</li>
        <li><b>Session data:</b> a session ID and role, held in Redis for the length of your session (at most 24 hours), plus one strictly necessary cookie that keeps you signed in.</li>
        <li><b>Security log:</b> sign-ins, sign-outs, denied requests and role or session changes, with your IP address, the page requested and your user ID. Anonymous requests that are denied are logged too, and denied requests are counted per IP address for five minutes to limit abuse.</li>
        <li><b>Provider logs:</b> Supabase and Vercel keep their own technical logs (such as IP address and browser type) to run and secure their services.</li>
      </ul>

      <h2 className="text-lg font-semibold">Why, and the legal basis</h2>
      <p>
        To let you sign in and to protect the demo from abuse. The basis is legitimate interests
        (keeping the service secure) and, for the account itself, providing the service you asked for.
        No analytics, advertising or tracking cookies are used, and nothing is sold or used for marketing.
      </p>

      <h2 className="text-lg font-semibold">How long it is kept</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Sessions: until the session expires or is revoked.</li>
        <li>Security log: only the most recent 5,000 events are kept, and the whole log is deleted after 30 days without new events.</li>
        <li>Account data: until you ask for the account to be deleted. Deleting the account also deletes your role. Security log entries that mention its user ID are not edited individually; they age out as described above.</li>
      </ul>

      <h2 className="text-lg font-semibold">Who processes it</h2>
      <p>
        Supabase (authentication and database), Upstash or another Redis host (sessions and log) and
        Vercel (hosting). These may process data outside the UK; they rely on the UK&rsquo;s approved
        international transfer safeguards.
      </p>

      <h2 className="text-lg font-semibold">Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, object to its use, or restrict it, by emailing the
        address above. You can also complain to the Information Commissioner&rsquo;s Office at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" className="underline">ico.org.uk</a>.
      </p>

      <p className="text-muted">
        This demo is not intended for children under 13. Please use a throwaway email address for this demo. Do not reuse a real password.
      </p>
    </div>
  );
}
