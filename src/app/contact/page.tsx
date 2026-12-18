import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact DairyHub", description: "Contact the DairyHub team for support, corrections, advertising or partnerships." };
export default function Contact() {
  return (<main className="max-w-3xl mx-auto p-6 prose prose-slate">
    <h1>Contact Us</h1>
    <p>Questions, corrections, suggestions, advertising or partnership enquiries — we would love to hear from you.</p>
    <ul>
      <li><strong>Email:</strong> <a href="mailto:saurabhthakur8080@gmail.com">saurabhthakur8080@gmail.com</a></li>
      <li><strong>Website:</strong> <a href="https://dairyhub.co.in">dairyhub.co.in</a></li>
      <li><strong>Android app:</strong> <a href="https://play.google.com/store/apps/details?id=in.co.dairyhub">Dairy Hub on Google Play</a></li>
    </ul>
    <p>We usually reply within 2–3 working days. For job-related queries, please apply directly through the employer link given with each listing — DairyHub does not charge any fee for job applications.</p>
    <p><a href="/">← Back to DairyHub</a> · <a href="/about">About</a> · <a href="/privacy">Privacy Policy</a></p>
  </main>);
}
