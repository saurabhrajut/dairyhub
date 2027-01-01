// rollout: FSSAI upgrade licensing schedule4 sampling labelling penalties checklist both languages
// rollout: attach prod-shrikhand video PeMfNbx2eH8 (Food&Dairy Knowledge)
// rollout: attach 9 tutorial videos how-to-login prod-shrikhand prod-pedha-burfi prod-cheese prod-ghee-recovery prod-pasteurization prod-evaporator prod-drying prod-paneer-coagulant
// rollout: attach prod-khoa-yield video hfc12196B_0
// rollout: attach prod-butter-yield video GTgOa-5DlLw
// rollout: attach prod-cream-sep video uvz3ZChk8os
// rollout: attach shift-report video L1NFjnHOggA
// rollout: attach std2-fat-snf-clr video 5x8egMVNAfQ
// rollout: attach std2-auto-std Automated Two-Component video CMvAoq0NV2s
// rollout: Verification Validation upgrade real problems visuals checklist troubleshooting deep both languages
// rollout: Audits upgrade real plant problems visuals checklist troubleshooting deep both languages
// rollout: Production Calculations accuracy audit fixes visuals both languages
// rollout: Packaging Testing upgrade visuals checklist troubleshooting both languages
// rollout: Chromatography upgrade visuals calculations checklist troubleshooting both languages
// rollout: Sarathi language dropdown near typing
// rollout: Sarathi energetic clear male voice, orb only no screen glow
// rollout: Sarathi voice react iPhone TTS language selector bottom typing
// sarathi-superadvanced rollout
// rollout: Pest Control upgrade visuals checklist troubleshooting both languages
// rollout: Solution Preparation upgrade visuals bilingual guide cards overflow fix
// rollout: ETP section upgrade visuals operation design calculations both languages
// rollout: attach std2-recombined video 3FxDJxbbh2Y
// rollout: attach std2-reconstituted video L7i6T28l83E
// rollout: attach std2-pearson-fat video 6HoSwx4_W-c
// rollout: attach std2-multi-milk video 3wRrs4y2VIg
// rollout: attach std2-batch Multi-Solids video CIffb7EorLM
// rollout: tutorial thumbnails in-app player + YouTube button
// rollout: attach std1-single-milk video QqDbRHtCXB4
// DairyHub tutorial videos attached: Standardization I + SNF calculator (YouTube)
import './globals.css';
// Food Testing upgrade live on Firebase + Vercel (2026-12-18).
// Adulteration test-tube visuals (Original vs Adulterated) live (2026-12-19).
// Microbiology Positive vs Negative visuals + 23 new tests live (2026-12-19).
// Ads earning optimize: consent + app-open ready + lazy slots (2026-12-19).
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/context/auth-context";
import { Toaster } from "@/components/ui/toaster";
import { SubscriptionProvider } from "@/context/subscription-context";
import { LanguageProvider } from "@/context/language-context";
import Script from 'next/script';
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { SplashScreenProvider } from "@/context/splash-screen-context";
import { ReadingModeProvider } from "@/context/reading-mode-context";
import type { Viewport } from 'next';

// Mobile QA guardrail (docs/mobile-qa.md): viewport-fit=cover for safe areas,
// interactive-widget=resizes-content so the keyboard shrinks the layout
// instead of overlapping inputs (Android Chrome + Capacitor WebView).
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

const inter = { variable: '--font-inter', className: '' };
const spaceGrotesk = { variable: '--font-space-grotesk', className: '' };
const notoDevanagari = { variable: '--font-noto-devanagari', className: '' };

import { FavoritesProvider } from "@/context/favorites-context";

export const metadata = {
  title: 'Dairy Hub: Dairy Technology, Milk Standardization & QA Guide',
  description: 'The ultimate digital companion for dairy technology, milk standardization calculations, SNF & Fat estimation, dairy processing guides, QA/QC formats, and plant quality assurance.',
  applicationName: 'Dairy Hub',
  keywords: [
    'Dairy Technology',
    'Milk Standardization Calculator',
    'Dairy Processing App',
    'Pearson Square Milk',
    'SNF Fat Calculator',
    'Dairy QA QC Formats',
    'Dairy Plant Management',
    'FSSAI Dairy Standards',
    'Milk Testing Equipment',
    'Dairy Hub'
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Dairy Hub',
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    'google-adsense-account': 'ca-pub-1786473188592937',
  },
};

import { AppBackButtonHandler } from "@/components/mobile/app-back-button-handler";
import { AntiCopyGuard } from "@/components/security/anti-copy-guard";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-192x192.png" />
        <meta name="theme-color" content="#4F46E5" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Dairy Hub" />
        
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1786473188592937"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>

      <body className={cn('font-body antialiased', inter.variable, spaceGrotesk.variable, notoDevanagari.variable)}>
        {/* Provider order is critical - SplashScreen must be outermost */}
        <SplashScreenProvider>
          <ReadingModeProvider>
            <FirebaseClientProvider>
              <LanguageProvider>
                <SubscriptionProvider>
                  <AuthProvider>
                    <FavoritesProvider>
                      {children}
                      
                    </FavoritesProvider>
                  </AuthProvider>
                </SubscriptionProvider>
              </LanguageProvider>
            </FirebaseClientProvider>
          </ReadingModeProvider>
        </SplashScreenProvider>
        
        <Toaster />
        <AntiCopyGuard />
        <AppBackButtonHandler />
        
        <Script id="chunk-error-handler">
          {`
            window.addEventListener('error', (event) => {
              if (event.message && (event.message.includes('ChunkLoadError') || event.message.includes('Loading chunk'))) {
                console.warn('ChunkLoadError detected, forcing page reload.');
                window.location.reload();
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}

// rollout: attach SMP & Water tutorial video vpDUWNI0_Ng
// cip-upgrade rollout trigger (Firebase filter src/app/*) 2026-12-21

// milk-handling-upgrade rollout trigger (Firebase filter src/app/*) 2026-12-21
// dairy-industry-upgrade rollout trigger

// calculator-stale-result-fix rollout trigger (Firebase filter src/app/*) 2026-12-21

// expert-support-upgrade rollout trigger (Firebase filter src/app/*) 2026-12-22

// rollout: attach std2-clr-increase video WvN4Q--xKoE (Firebase filter src/app/*) 2026-12-22

// rollout: attach std2-clr-correction video QhWYW1JHfxc (Firebase filter src/app/*) 2026-12-23
