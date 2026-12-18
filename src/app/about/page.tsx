import type { Metadata } from "next";
export const metadata: Metadata = { title: "About DairyHub", description: "DairyHub — dairy calculators, knowledge, jobs, Sarathi AI and career tools for dairy & food professionals and students." };
export default function About() {
  return (<main className="max-w-3xl mx-auto p-6 prose prose-slate">
    <h1>About DairyHub</h1>
    <p>DairyHub is a free learning and career platform built for dairy and food technology professionals, engineers, lab technicians, quality and production staff, and students across India.</p>
    <h2>What you will find here</h2>
    <ul>
      <li><strong>Dairy calculators</strong> — fat/SNF, standardization, pricing, lab and production calculations with worked examples.</li>
      <li><strong>Dairy knowledge</strong> — milk chemistry, microbiology, FSSAI standards, HACCP, CIP, processing, adulteration testing and more, with labelled diagrams.</li>
      <li><strong>Live Jobs</strong> — daily updated dairy &amp; food industry jobs with direct apply links.</li>
      <li><strong>Sarathi AI</strong> — a dairy assistant that answers in Hinglish or English.</li>
      <li><strong>Career tools</strong> — professional Resume Builder, Expert Support and resume-based Interview Preparation.</li>
    </ul>
    <h2>Our mission</h2>
    <p>To make practical, plant-level dairy knowledge accessible to everyone — from a first-year student to an experienced plant manager — in simple language, free of cost.</p>
    <p>DairyHub is also available as an Android app on the Google Play Store (Dairy Hub).</p>
    <p><a href="/">← Back to DairyHub</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy Policy</a></p>
  </main>);
}
