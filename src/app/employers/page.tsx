import type { Metadata } from "next";
import { JOB_LISTING_PLANS, CONTACT_EMAIL } from "@/lib/monetization";
export const metadata: Metadata = { title: "Post a Job — DairyHub for Employers", description: "Reach dairy & food professionals. Post standard, featured or sponsored job listings on DairyHub." };
export default function Employers() {
  return (<main className="max-w-4xl mx-auto p-6">
    <h1 className="text-3xl font-extrabold text-gray-900">Post a Job on DairyHub</h1>
    <p className="mt-2 text-gray-600">Reach dairy &amp; food technology professionals, engineers, QA/lab and production staff across India.</p>
    <div className="grid sm:grid-cols-3 gap-4 mt-6">
      {JOB_LISTING_PLANS.map((p) => (
        <div key={p.name} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col">
          <p className="font-bold text-gray-800">{p.name}</p>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">{p.price === 0 ? "Free" : `₹${p.price}`}<span className="text-xs font-medium text-gray-500"> / {p.days} days</span></p>
          <ul className="text-sm text-gray-600 mt-3 space-y-1 flex-1">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("DairyHub Job Posting: " + p.name)}&body=${encodeURIComponent("Company:\nJob title:\nLocation:\nExperience:\nSalary range:\nApply email/link:\nJob description:\n")}`}
             className="mt-4 text-center rounded-full bg-blue-600 text-white font-bold py-2 text-sm hover:bg-blue-700">Post via Email</a>
        </div>
      ))}
    </div>
    <p className="text-sm text-gray-500 mt-6">Send your job details by email — we publish within 24 hours and share payment details for paid plans (UPI/Razorpay). No commission on hiring.</p>
    <p className="mt-4 text-sm"><a href="/" className="text-blue-700 hover:underline">← Back to DairyHub</a> · <a href="/contact" className="text-blue-700 hover:underline">Contact</a></p>
  </main>);
}
