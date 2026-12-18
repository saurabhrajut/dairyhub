import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy — DairyHub", description: "How DairyHub collects, uses and protects your data, including Google AdSense advertising cookies." };
export default function Privacy() {
  return (<main className="max-w-3xl mx-auto p-6 prose prose-slate">
    <h1>Privacy Policy</h1>
    <p><em>Last updated: 18 December 2026</em></p>
    <p>DairyHub (&quot;we&quot;, &quot;us&quot;) operates dairyhub.co.in and the Dairy Hub Android app. This policy explains what data we collect and how we use it.</p>
    <h2>Information we collect</h2>
    <ul>
      <li><strong>Account data:</strong> name and email when you sign up (via Firebase Authentication).</li>
      <li><strong>Usage data:</strong> pages visited and features used, to improve the service.</li>
      <li><strong>Payment data:</strong> Premium payments are processed by Razorpay; we do not store your card details.</li>
    </ul>
    <h2>Advertising &amp; cookies (Google AdSense)</h2>
    <p>We use Google AdSense to display advertisements. Google and its partners use cookies, including the DoubleClick cookie, to serve ads based on your visits to this and other websites. You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Third-party vendors may also use cookies for ad measurement and fraud prevention. You can control cookies through your browser settings.</p>
    <h2>How we use data</h2>
    <p>To provide calculators, knowledge content, jobs, AI assistance and career tools; to manage Premium subscriptions; and to keep the service secure. We do not sell your personal data.</p>
    <h2>Third-party services</h2>
    <p>Firebase (authentication/hosting), Google AdSense (advertising), Razorpay (payments) and public job feeds. Each processes data under its own privacy policy.</p>
    <h2>Your rights</h2>
    <p>You may request access to, correction of, or deletion of your account data by emailing us. Deleting your account removes your profile and subscription records.</p>
    <h2>Contact</h2>
    <p><a href="mailto:saurabhthakur8080@gmail.com">saurabhthakur8080@gmail.com</a></p>
    <p><a href="/">← Back to DairyHub</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></p>
  </main>);
}
