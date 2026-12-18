// AdMob (Android app only). All calls guarded: no-op on web.
import { Capacitor } from "@capacitor/core";
export const ADMOB = {
  appId: "ca-app-pub-1786473188592937~7299390451",
  banner: "ca-app-pub-1786473188592937/1907142174",
  interstitial: "ca-app-pub-1786473188592937/5882367008",
  rewarded: "ca-app-pub-1786473188592937/9538220181",
};
let initialized = false;
let lastInterstitial = 0;
async function plugin() {
  if (!Capacitor.isNativePlatform()) return null;
  const { AdMob } = await import("@capacitor-community/admob");
  if (!initialized) { await AdMob.initialize({}); initialized = true; }
  return AdMob;
}
export async function showBannerAd(isPro: boolean) {
  try {
    const AdMob = await plugin(); if (!AdMob) return;
    if (isPro) { await AdMob.hideBanner().catch(() => {}); return; }
    const { BannerAdSize, BannerAdPosition } = await import("@capacitor-community/admob");
    await AdMob.showBanner({ adId: ADMOB.banner, adSize: BannerAdSize.ADAPTIVE_BANNER, position: BannerAdPosition.BOTTOM_CENTER, margin: 56 });
  } catch {}
}
/** Call after closing a topic; capped to max 1 per 3 minutes, never on startup. */
export async function maybeShowInterstitial(isPro: boolean) {
  try {
    if (isPro || Date.now() - lastInterstitial < 3 * 60 * 1000) return;
    const AdMob = await plugin(); if (!AdMob) return;
    await AdMob.prepareInterstitial({ adId: ADMOB.interstitial });
    lastInterstitial = Date.now();
    await AdMob.showInterstitial();
  } catch {}
}
export async function showRewardedAd(): Promise<boolean> {
  try {
    const AdMob = await plugin(); if (!AdMob) return false;
    await AdMob.prepareRewardVideoAd({ adId: ADMOB.rewarded });
    const reward = await AdMob.showRewardVideoAd();
    return !!reward;
  } catch { return false; }
}
