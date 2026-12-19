# DairyHub Ads — earning setup (policy-safe)

Ads automatic aate hain; earning traffic + viewability par depend karti hai,
koi fixed guarantee nahi. Invalid clicks / khud click karna = account ban risk,
kabhi mat karo.

## Already live in code
- Web: AdSense Auto Ads ON (account side) + manual slots ready
  (`NEXT_PUBLIC_ADSENSE_SLOT_HOME/JOBS/TOPIC/TOOLS`), lazy-load near
  viewport, CLS-safe. Premium users ko ads nahi.
- App (AdMob): adaptive banner, interstitial topic-close par (1/3min,
  max 6/session, preloaded), rewarded opt-in, UMP consent flow.
- app-ads.txt + ads.txt dono sites live.

## Saurabh ke account steps (zyada earning ke liye)
1. AdMob > Apps > Dairy Hub > Ad units > **App open** unit banao,
   uska ID `NEXT_PUBLIC_ADMOB_APP_OPEN` env me set karo (Vercel +
   Firebase) — code automatic foreground-return par dikhayega (1/4h).
2. AdMob > Mediation: Meta Audience Network + Liftoff/Unity jaise
   networks jodo — competition badhne se eCPM badhta hai. Har network
   ka account + app ID lagega.
3. AdSense > Ads > By ad unit: Display (home/jobs) + In-article
   (topic) units banao, slot IDs env me set karo.
4. AdSense identity verification (1 Feb 2027 se pehle) — warna payment hold.
5. Play Store 1.2.0 AAB upload — bina iske app me ad requests hi nahi jayengi.

## Policy guardrails (code me enforced)
- Startup par full-screen ad nahi; interstitial sirf natural break par.
- Premium = zero ads. Ads content ko dhakte nahi, click ke liye majboor nahi.
- Consent (UMP) pehle, phir ads.
