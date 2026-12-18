"use client";
import { useEffect, useRef, useState } from "react";
import { Crown, ExternalLink } from "lucide-react";
import { useSubscription } from "@/context/subscription-context";
import { ADSENSE_CLIENT, AD_SLOTS, AFFILIATE_RESOURCES } from "@/lib/monetization";
import { SubscriptionModal } from "./subscription-modal";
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
 *  (Auto Ads covers placements meanwhile). Hidden for Premium users. */
export function AdSlot({ placement, className = "" }: { placement: string; className?: string }) {
  const { isPro } = useSubscription();
  const isNative = useIsNativeApp();
  const slot = AD_SLOTS[placement];
  const pushed = useRef(false);
  useEffect(() => {
    if (!slot || isPro || pushed.current) return;
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); pushed.current = true; } catch {}
  }, [slot, isPro]);
  if (!slot || isPro || isNative) return null;
  return (
    <div className={`my-4 text-center ${className}`} aria-label="Advertisement">
      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Advertisement</p>
      <ins className="adsbygoogle" style={{ display: "block", minHeight: 90 }}
        data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot}
        data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}

export function PremiumUpsell({ compact = false }: { compact?: boolean }) {
  const { isPro } = useSubscription();
  const isNative = useIsNativeApp();
  const [open, setOpen] = useState(false);
  if (isPro || isNative) return null;
  return (
    <>
      <div className={`my-3 sm:my-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow ${compact ? "p-3" : "p-3 sm:p-5"}`}>
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Crown className="h-6 w-6 sm:h-8 sm:w-8 shrink-0" />
            <div>
              <p className="font-bold text-sm sm:text-base">Go Premium — Ad-Free DairyHub</p>
              {!compact && <p className="hidden sm:block text-sm text-amber-50">No ads, full Sarathi AI, Expert Support, Interview Prep &amp; all premium calculators. Plans from ₹10/day.</p>}
              {compact && <p className="text-xs text-amber-50">Remove ads + unlock all premium features. From ₹10/day.</p>}
            </div>
          </div>
          <button onClick={() => setOpen(true)} className="rounded-full bg-white text-orange-700 font-bold px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm hover:bg-amber-50">Upgrade Now</button>
        </div>
      </div>
      <SubscriptionModal isOpen={open} setIsOpen={setOpen} />
    </>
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
export function SponsoredJobs() {
  const isNative = useIsNativeApp();
  if (!SPONSORED_JOBS.length || isNative) return null;
  return (
    <div className="px-4 pt-3 space-y-2">
      {SPONSORED_JOBS.map((j) => (
        <a key={j.applyUrl} href={j.applyUrl} target="_blank" rel="noopener noreferrer sponsored"
           className="block rounded-xl border-2 border-amber-400 bg-amber-50 p-3">
          <p className="text-[10px] uppercase tracking-widest text-amber-600 font-bold">Sponsored</p>
          <p className="font-bold text-gray-800">{j.title}</p>
          <p className="text-xs text-gray-600">{j.company} · {j.location}</p>
        </a>
      ))}
    </div>
  );
}
