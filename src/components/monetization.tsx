"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { useSubscription } from "@/context/subscription-context";
import { ADSENSE_CLIENT, AD_SLOTS, AFFILIATE_RESOURCES } from "@/lib/monetization";
import { Capacitor } from "@capacitor/core";

/** True inside the Android/iOS app. Monetization UI stays website-only
 *  (Firebase + Vercel); the app homepage stays as before. AdMob native
 *  ads are separate and unaffected. SSR-safe: false until mounted. */
export function useIsNativeApp() {
  const [native, setNative] = useState(true); // hidden until checked: no flash in app
  useEffect(() => { try { setNative(Capacitor.isNativePlatform()); } catch {} }, []);
  return native;
}

/** Manual AdSense slot. Renders nothing until a slot ID env is set
 *  (Auto Ads covers placements meanwhile). Hidden for Premium users.
 *  Lazy: the ad request fires only when the slot nears the viewport
 *  (better viewability = better earning, less wasted impressions);
 *  reserved min-height keeps CLS at zero while it loads. */
export function AdSlot({ placement, className = "", format = "auto" }: { placement: string; className?: string; format?: "auto" | "fluid" }) {
  const { isPro } = useSubscription();
  const isNative = useIsNativeApp();
  const slot = AD_SLOTS[placement];
  const pushed = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!slot || isPro || pushed.current || !boxRef.current) return;
    const push = () => {
      if (pushed.current) return;
      pushed.current = true;
      try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
    };
    if (!("IntersectionObserver" in window)) { push(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { push(); io.disconnect(); }
    }, { rootMargin: "400px" });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, [slot, isPro]);
  if (!slot || isPro || isNative) return null;
  return (
    <div ref={boxRef} className={`my-4 text-center ${className}`} aria-label="Advertisement">
      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Advertisement</p>
      <ins className="adsbygoogle" style={{ display: "block", minHeight: 100 }}
        data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot}
        data-ad-format={format} data-full-width-responsive="true" />
    </div>
  );
}

export function AffiliateResources() {
  const isNative = useIsNativeApp();
  if (!AFFILIATE_RESOURCES.length || isNative) return null;
  return (
    <section className="my-6 rounded-2xl bg-white/70 border border-gray-200 p-5">
      <h3 className="font-bold text-gray-800">Recommended Resources</h3>
      <p className="text-xs text-gray-500 mb-3">Affiliate links — we may earn a commission at no extra cost to you.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {AFFILIATE_RESOURCES.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer sponsored"
             className="rounded-xl border border-gray-200 p-3 hover:border-blue-400 bg-white">
            <p className="font-semibold text-sm flex items-center gap-1">{r.title} <ExternalLink className="h-3 w-3" /></p>
            <p className="text-xs text-gray-600 mt-1">{r.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

import { CONTACT_EMAIL, WHATSAPP_NUMBER, PAID_SERVICES, DIGITAL_PRODUCTS, SPONSORED_JOBS } from "@/lib/monetization";
export function enquiryLink(subject: string) {
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi DairyHub, I want to enquire about: " + subject)}`
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("DairyHub Enquiry: " + subject)}`;
}
export function PaidServices() {
  const isNative = useIsNativeApp();
  if (isNative) return null;
  return (
    <section className="my-6">
      <h3 className="font-bold text-gray-800 text-lg">Expert Services</h3>
      <p className="text-xs text-gray-500 mb-3">Book by enquiry — we confirm slot &amp; payment details on email/WhatsApp.</p>
      <div className="grid sm:grid-cols-3 gap-3">
        {PAID_SERVICES.map((s) => (
          <div key={s.name} className="rounded-2xl bg-white/80 border border-gray-200 p-4 flex flex-col">
            <p className="font-bold text-gray-800">{s.name}</p>
            <p className="text-blue-700 font-extrabold mt-1">₹{s.price} <span className="text-xs font-medium text-gray-500">{s.unit}</span></p>
            <p className="text-xs text-gray-600 mt-2 flex-1">{s.description}</p>
            <a href={enquiryLink(s.name)} className="mt-3 text-center rounded-full bg-blue-600 text-white text-sm font-bold py-2 hover:bg-blue-700">Book / Enquire</a>
          </div>
        ))}
      </div>
    </section>
  );
}
export function DigitalProducts() {
  const isNative = useIsNativeApp();
  if (!DIGITAL_PRODUCTS.length || isNative) return null;
  return (
    <section className="my-6">
      <h3 className="font-bold text-gray-800 text-lg">SOPs, Formats &amp; Notes</h3>
      <div className="grid sm:grid-cols-3 gap-3 mt-3">
        {DIGITAL_PRODUCTS.map((p) => (
          <div key={p.title} className="rounded-2xl bg-white/80 border border-gray-200 p-4">
            <p className="font-bold text-gray-800">{p.title}</p>
            <p className="text-xs text-gray-600 mt-1">{p.description}</p>
            <p className="text-blue-700 font-extrabold mt-2">₹{p.price}</p>
            <a href={p.url} className="mt-2 inline-block rounded-full bg-blue-600 text-white text-sm font-bold px-4 py-2">Get Access</a>
          </div>
        ))}
      </div>
    </section>
  );
}
export function SponsoredJobs({ onSelect }: { onSelect?: (job: { title: string; company: string; location: string; applyUrl: string }) => void } = {}) {
  const isNative = useIsNativeApp();
  if (!SPONSORED_JOBS.length || isNative) return null;
  return (
    <div className="px-4 pt-3 space-y-2">
      {SPONSORED_JOBS.map((j) => (
        <button key={j.applyUrl} onClick={() => onSelect?.(j)}
           className="block w-full text-left rounded-xl border-2 border-amber-400 bg-amber-50 p-3">
          <p className="text-[10px] uppercase tracking-widest text-amber-600 font-bold">Sponsored</p>
          <p className="font-bold text-gray-800">{j.title}</p>
          <p className="text-xs text-gray-600">{j.company} · {j.location}</p>
        </button>
      ))}
    </div>
  );
}
