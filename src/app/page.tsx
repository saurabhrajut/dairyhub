// sarathi-ball physics live
"use client";
// Lab Equipments detail upgrade (clean scientific text, no raw symbols).
// Homepage stays clean: no Premium banner or Expert Services section anywhere (premium via Profile, ads only).

import dynamic from 'next/dynamic';
const Header = dynamic(() => import('@/components/header').then(m => ({ default: m.Header })), { ssr: false });
const TopicGrid = dynamic(() => import('@/components/topic-grid').then(m => ({ default: m.TopicGrid })), { ssr: false, loading: () => <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div></div> });
const DailyTip = dynamic(() => import('@/components/daily-tip').then(m => ({ default: m.DailyTip })), { ssr: false });
const FestivalTicker = dynamic(() => import('@/components/festival-ticker').then(m => ({ default: m.FestivalTicker })), { ssr: false });
const SarathiOrb = dynamic(() => import('@/components/dairydive-voice').then(m => ({ default: m.SarathiOrb })), { ssr: false });
import {
  FlaskConical,
  Beaker,
  Pipette,
  Settings,
  TestTube,
  Microscope,
  Combine,
  Loader2
} from "lucide-react";
import React, { useState, useEffect } from 'react';
const SplashScreen = dynamic(() => import('@/components/splash-screen'), { ssr: false });
import { useSplashScreen } from "@/context/splash-screen-context";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { AdSlot, AffiliateResources, DigitalProducts } from "@/components/monetization";
import { useSubscription } from "@/context/subscription-context";
import { showBannerAd } from "@/lib/admob";

const AnimatedBackground = () => {
  const icons = [
    { Icon: FlaskConical, style: { animationDelay: '0s', animationDuration: '15s', left: '10%' } },
    { Icon: Beaker, style: { animationDelay: '2s', animationDuration: '17s', left: '20%' } },
    { Icon: Pipette, style: { animationDelay: '4s', animationDuration: '20s', left: '30%' } },
    { Icon: Settings, style: { animationDelay: '1s', animationDuration: '22s', left: '40%', fontSize: '24px' } },
    { Icon: TestTube, style: { animationDelay: '6s', animationDuration: '16s', left: '50%' } },
    { Icon: Microscope, style: { animationDelay: '8s', animationDuration: '18s', left: '60%' } },
    { Icon: FlaskConical, style: { animationDelay: '3s', animationDuration: '19s', left: '70%' } },
    { Icon: Combine, style: { animationDelay: '7s', animationDuration: '21s', left: '80%' } },
    { Icon: Settings, style: { animationDelay: '5s', animationDuration: '25s', left: '90%', fontSize: '20px' } },
    { Icon: Beaker, style: { animationDelay: '9s', animationDuration: '15s', left: '55%' } },
    { Icon: Microscope, style: { animationDelay: '10s', animationDuration: '23s', left: '15%' } },
    { Icon: TestTube, style: { animationDelay: '11s', animationDuration: '19s', left: '65%' } },
    { Icon: Pipette, style: { animationDelay: '12s', animationDuration: '24s', left: '25%' } },
  ];

  return (
    <div className="background-animations">
      {icons.map((item, index) => {
        const { Icon, style } = item;
        return <Icon key={index} className="animated-icon" style={style} />;
      })}
    </div>
  );
};

const BottomNav = dynamic(() => import('@/components/bottom-nav').then(m => ({ default: m.BottomNav })), { ssr: false });
const OnboardingTourModal = dynamic(() => import('@/components/onboarding-tour-modal').then(m => ({ default: m.OnboardingTourModal })), { ssr: false });

export default function Home() {
  const { isFinished } = useSplashScreen();
  const [isBouncing, setIsBouncing] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const { user, loading } = useAuth();
  const { isPro } = useSubscription();
  useEffect(() => { if (user) showBannerAd(isPro); }, [user, isPro]);
  const router = useRouter();

  useEffect(() => {
    const onDairyDive = (e: Event) => {
      const d = (e as CustomEvent).detail || {};
      if (d.action === 'tab' && d.tab) setActiveTab(d.tab);
    };
    window.addEventListener('dairydive:command', onDairyDive);
    try {
      const pending = JSON.parse(sessionStorage.getItem('dairydive-pending') || 'null');
      if (pending?.action === 'tab' && pending.tab) setActiveTab(pending.tab);
    } catch { /* noop */ }
    return () => window.removeEventListener('dairydive:command', onDairyDive);
  }, []);

  useEffect(() => {
    // Check if query param specifies tab
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      if (tab) {
        setActiveTab(tab);
      }
    }
  }, []);

  useEffect(() => {
    if (isFinished && !loading && !user) {
      router.push('/login');
    }
  }, [isFinished, loading, user, router]);

  const handleBounce = () => {
    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 700);
  };

  if (!isFinished) {
    return <SplashScreen />;
  }
  
  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[100dvh]">
          <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="relative min-h-[100dvh] bg-gradient-to-br from-background to-blue-50 pb-16">
      <AnimatedBackground />
      <div className="max-w-7xl mx-auto p-4 sm:p-6 relative z-10">
        <Header />
        <main>
          <DailyTip />
          <FestivalTicker />
          <div className="text-center my-6 cursor-pointer" onClick={handleBounce}>
            <h2 className={cn(
                "font-headline text-2xl sm:text-3xl font-bold text-gray-800 text-pop-initial",
                isBouncing && 'bouncing'
              )}>
              Dairy Information & Calculations
            </h2>
            <p className={cn(
                "font-headline text-xs sm:text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent"
              )} style={{ animationDelay: '0.4s' }}>
              By Saurabh Rajput
            </p>
          </div>

          <TopicGrid activeTab={activeTab} />
          <AdSlot placement="home" />
          <AffiliateResources />
          <DigitalProducts />
        </main>
        
        <footer className="w-full py-6 mt-6 border-t border-gray-200/50 text-center z-20 relative mb-12">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} Dairy Hub. All rights reserved.</p>
        </footer>
      </div>

      <OnboardingTourModal />
      <SarathiOrb />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
