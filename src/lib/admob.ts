// AdMob (Android app only). All calls guarded: no-op on web.
//
// Earning setup (policy-safe, 2026-12-19):
// - UMP consent is requested before the first ad (EEA/UK requirement;
//   elsewhere Google returns "not required" and ads load normally).
// - Anchored adaptive banner (best fill for the width), premium = no ads.
// - Interstitial only on topic close, max 1 per 3 min + max 6 per session,
//   preloaded so it is ready at the natural break (never on startup,
//   never mid-task — that is both policy and UX).
// - Rewarded is opt-in only (user taps), preloaded.
// - App-open: activates automatically once an App Open ad unit ID is set
//   in NEXT_PUBLIC_ADMOB_APP_OPEN (create it in AdMob > Apps > Dairy Hub
//   > Ad units > App open). Shows only when returning to foreground,
//   max 1 per 4 hours, never blocks cold start.
import { Capacitor } from "@capacitor/core";

export const ADMOB = {
  appId: "ca-app-pub-1786473188592937~7299390451",
  banner: "ca-app-pub-1786473188592937/1907142174",
  interstitial: "ca-app-pub-1786473188592937/5882367008",
  rewarded: "ca-app-pub-1786473188592937/9538220181",
  appOpen: process.env.NEXT_PUBLIC_ADMOB_APP_OPEN || "",
};

let initialized = false;
let consentDone = false;
let lastInterstitial = 0;
let sessionInterstitials = 0;
let interstitialReady = false;
let rewardedReady = false;
let lastAppOpen = 0;
let appOpenArmed = false;

async function plugin() {
  if (!Capacitor.isNativePlatform()) return null;
  const { AdMob } = await import("@capacitor-community/admob");
  if (!initialized) {
    await AdMob.initialize({});
    initialized = true;
  }
  if (!consentDone) {
    consentDone = true;
    try {
      const info: any = await (AdMob as any).requestConsentInfo?.();
      if (info?.isConsentFormAvailable && info?.status === "REQUIRED") {
        await (AdMob as any).showConsentForm?.();
      }
    } catch { /* consent unavailable -> Google serves limited/non-personalised */ }
  }
  return AdMob;
}

export async function showBannerAd(isPro: boolean) {
  try {
    const AdMob = await plugin(); if (!AdMob) return;
    if (isPro) { await AdMob.hideBanner().catch(() => {}); return; }
    const { BannerAdSize, BannerAdPosition } = await import("@capacitor-community/admob");
    await AdMob.showBanner({ adId: ADMOB.banner, adSize: BannerAdSize.ADAPTIVE_BANNER, position: BannerAdPosition.BOTTOM_CENTER, margin: 56 });
    // Warm up full-screen formats + app-open while the user reads.
    preloadInterstitial();
    preloadRewarded();
    armAppOpen(isPro);
  } catch {}
}

async function preloadInterstitial() {
  try {
    if (interstitialReady) return;
    const AdMob = await plugin(); if (!AdMob) return;
    await AdMob.prepareInterstitial({ adId: ADMOB.interstitial });
    interstitialReady = true;
  } catch { interstitialReady = false; }
}

async function preloadRewarded() {
  try {
    if (rewardedReady) return;
    const AdMob = await plugin(); if (!AdMob) return;
    await AdMob.prepareRewardVideoAd({ adId: ADMOB.rewarded });
    rewardedReady = true;
  } catch { rewardedReady = false; }
}

/** Call after closing a topic; capped, never on startup. */
export async function maybeShowInterstitial(isPro: boolean) {
  try {
    if (isPro || sessionInterstitials >= 6 || Date.now() - lastInterstitial < 3 * 60 * 1000) return;
    const AdMob = await plugin(); if (!AdMob) return;
    if (!interstitialReady) await preloadInterstitial();
    if (!interstitialReady) return;
    lastInterstitial = Date.now();
    sessionInterstitials += 1;
    interstitialReady = false;
    await AdMob.showInterstitial();
    preloadInterstitial(); // next one ready for the next natural break
  } catch {}
}

export async function showRewardedAd(): Promise<boolean> {
  try {
    const AdMob = await plugin(); if (!AdMob) return false;
    if (!rewardedReady) await preloadRewarded();
    rewardedReady = false;
    const reward = await AdMob.showRewardVideoAd();
    preloadRewarded();
    return !!reward;
  } catch { return false; }
}

/** App-open on foreground return only; no-op until unit ID env is set. */
async function armAppOpen(isPro: boolean) {
  try {
    if (isPro || !ADMOB.appOpen || appOpenArmed) return;
    const AdMob: any = await plugin(); if (!AdMob?.loadAppOpen) return;
    appOpenArmed = true;
    const load = () => AdMob.loadAppOpen({ adId: ADMOB.appOpen }).catch(() => {});
    await load();
    document.addEventListener("visibilitychange", async () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastAppOpen < 4 * 60 * 60 * 1000) return;
      try {
        const { value } = await AdMob.isAppOpenLoaded();
        if (value) {
          lastAppOpen = Date.now();
          await AdMob.showAppOpen();
          load(); // fresh ad for next foreground (expires in 4h)
        } else {
          load();
        }
      } catch {}
    });
  } catch {}
}
