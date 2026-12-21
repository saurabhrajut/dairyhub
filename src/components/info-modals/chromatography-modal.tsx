"use client";

import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { HplcIcon } from "@/components/icons";
import {
  ArrowLeft,
  Settings,
  Droplet,
  TestTube,
  FlaskConical,
  Layers,
  ListChecks,
  ChevronRight,
  LayoutGrid,
  Activity,
  Microscope
} from "lucide-react";

// Import individual content files
import { hplcContent } from "@/lib/content/chromatography/hplc-content";
import { gcContent } from "@/lib/content/chromatography/gc-content";
import { tlcContent } from "@/lib/content/chromatography/tlc-content";
import { ionExchangeContent } from "@/lib/content/chromatography/ion-exchange-content";
import { sizeExclusionContent } from "@/lib/content/chromatography/size-exclusion-content";
import { testingMethodsContent } from "@/lib/content/chromatography/testing-methods-content";
import { HplcFlowDiagram } from "@/components/dairy-diagrams";
import { ChromatographyHomeVisuals, chromatographyPracticalContent } from "./chromatography-upgrade-visuals";

// ─────────────────────────────────────────────
// Language-aware UI label helpers
// ─────────────────────────────────────────────
const LABELS = {
  hi: {
    backToTopics: "Topics par Wapas",
    topics: "Topics",
    modules: "Methods",
    langPill: "Chromatography Hinglish Content",
    topicsCount: (n: number) => `${n} topics`,
  },
  en: {
    backToTopics: "Back to Topics",
    topics: "Topics",
    modules: "Methods",
    langPill: "Chromatography English Content",
    topicsCount: (n: number) => `${n} topics`,
  },
};

// ─────────────────────────────────────────────
// Table Scroll & Prose Wrapper
// ─────────────────────────────────────────────
const wrapTablesInScrollDiv = (container: HTMLElement) => {
  container.querySelectorAll("table").forEach((table) => {
    if (table.parentElement?.classList.contains("table-scroll-wrap")) return;
    const wrapper = document.createElement("div");
    wrapper.className = "table-scroll-wrap overflow-x-auto w-full my-4 rounded-xl border border-gray-200 shadow-sm";
    table.parentNode?.insertBefore(wrapper, table);
    wrapper.appendChild(table);
    table.style.borderCollapse = "collapse";
    table.style.fontSize = "12px";
    table.style.width = "max-content";
    table.style.minWidth = "100%";
    table.querySelectorAll("td").forEach((td) => {
      (td as HTMLElement).style.border = "1px solid #e5e7eb";
      (td as HTMLElement).style.padding = "8px 12px";
      (td as HTMLElement).style.verticalAlign = "top";
      (td as HTMLElement).style.whiteSpace = "normal";
      (td as HTMLElement).style.minWidth = "120px";
    });
    table.querySelectorAll("th").forEach((th) => {
      (th as HTMLElement).style.border = "1px solid #e5e7eb";
      (th as HTMLElement).style.padding = "8px 12px";
      (th as HTMLElement).style.backgroundColor = "#f8fafc";
      (th as HTMLElement).style.fontWeight = "600";
      (th as HTMLElement).style.textAlign = "left";
      (th as HTMLElement).style.whiteSpace = "nowrap";
      (th as HTMLElement).style.color = "#334155";
    });
  });
};

const SectionBody = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) wrapTablesInScrollDiv(ref.current); }, [children]);
  return (
    <div ref={ref} className="p-4 sm:p-6 md:p-8 text-sm sm:text-base text-gray-700 leading-relaxed
      [&_h4]:font-bold [&_h4]:text-indigo-900 [&_h4]:mt-6 [&_h4]:mb-3 [&_h4]:text-sm sm:[&_h4]:text-lg [&_h4]:border-b [&_h4]:border-indigo-100 [&_h4]:pb-1
      [&_h5]:font-semibold [&_h5]:text-gray-800 [&_h5]:mt-4 [&_h5]:mb-2 [&_h5]:text-xs sm:[&_h5]:text-sm
      [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:break-words
      [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:mb-4
      [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_ol]:mb-4
      [&_li]:leading-relaxed [&_li]:break-words [&_li]:text-gray-600
      [&_strong]:text-gray-900 [&_em]:italic
      [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[11px] sm:[&_code]:text-[13px] [&_code]:font-mono [&_code]:break-all
      [&_sub]:text-[10px] [&_sup]:text-[10px]
      w-full max-w-full overflow-hidden box-border
    ">
      {children}
    </div>
  );
};

// ─────────────────────────────────────────────
// Section Wrapper for Details
// ─────────────────────────────────────────────
const Section = ({
  title,
  children,
  icon: Icon,
  accentColor = "blue",
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ElementType;
  accentColor?: string;
}) => {
  const headerGradients: Record<string, string> = {
    blue:    "from-blue-600 to-blue-500",
    orange:  "from-orange-600 to-orange-500",
    cyan:    "from-cyan-600 to-cyan-500",
    emerald: "from-emerald-600 to-emerald-500",
    red:     "from-red-600 to-red-500",
    purple:  "from-purple-600 to-purple-500",
    rose:    "from-rose-600 to-rose-500",
    amber:   "from-amber-600 to-amber-500",
    teal:    "from-teal-600 to-teal-500",
    indigo:  "from-indigo-600 to-indigo-500",
  };
  const gradient = headerGradients[accentColor] ?? headerGradients.blue;

  return (
    <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm mb-4 sm:mb-5 w-full max-w-full overflow-hidden box-border">
      <div className={`bg-gradient-to-r ${gradient} p-3 sm:p-5 flex items-center gap-2 sm:gap-3 rounded-t-xl sm:rounded-t-2xl`}>
        {Icon && (
          <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg sm:rounded-xl shrink-0">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
        )}
        <h2 className="text-sm sm:text-xl font-bold text-white font-headline leading-tight break-words">{title}</h2>
      </div>
      <SectionBody>{children}</SectionBody>
    </div>
  );
};

// ─────────────────────────────────────────────
// Dynamic Content Renderer
// ─────────────────────────────────────────────
const TopicContent = ({ content, accent }: { content: any, accent: string }) => {
  if (!content) return <p className="text-center text-muted-foreground p-8">Content coming soon...</p>;

  return (
    <div className="w-full max-w-full overflow-hidden">
      {Object.keys(content).map((key) => {
        const section = content[key];
        // Filter out metadata keys like 'mainTitle' or 'description'
        if (typeof section === 'object' && section !== null && section.title && section.content) {
          return (
            <Section key={key} title={section.title} accentColor={accent}>
              <div className="w-full max-w-full overflow-hidden break-words" dangerouslySetInnerHTML={{ __html: section.content }} />
            </Section>
          );
        }
        return null;
      })}
    </div>
  );
};

// ─────────────────────────────────────────────
// Topic Group Configuration
// ─────────────────────────────────────────────
const getTopicGroups = (topicMap: any, lang: "hi" | "en") => {
  return [
    {
      groupLabel: lang === "hi" ? "Advanced Chromatography (Unnat Chromatography)" : "Advanced Chromatography",
      groupIcon: Activity,
      topics: [
        {
          value: "hplc",
          title: topicMap.hplc?.mainTitle || "HPLC",
          subtitle: "High-Performance Liquid Chromatography",
          icon: HplcIcon as any,
          accent: "blue",
          badge: "Core",
          badgeVariant: "secondary" as const,
          colorClass: "text-blue-600",
          bgClass: "bg-blue-50 hover:bg-blue-100",
          borderClass: "border-blue-200 hover:border-blue-400"
        },
        {
          value: "gc",
          title: topicMap.gc?.mainTitle || "Gas Chromatography",
          subtitle: "Volatile & gaseous compound analysis",
          icon: Settings,
          accent: "purple",
          badge: "Advanced",
          badgeVariant: "secondary" as const,
          colorClass: "text-purple-600",
          bgClass: "bg-purple-50 hover:bg-purple-100",
          borderClass: "border-purple-200 hover:border-purple-400"
        },
      ],
    },
    {
      groupLabel: lang === "hi" ? "Standard aur Separation" : "Standard & Separation",
      groupIcon: Layers,
      topics: [
        {
          value: "tlc",
          title: topicMap.tlc?.mainTitle || "Thin Layer (TLC)",
          subtitle: "Planar chromatography techniques",
          icon: Layers,
          accent: "amber",
          badge: "Standard",
          badgeVariant: "secondary" as const,
          colorClass: "text-amber-600",
          bgClass: "bg-amber-50 hover:bg-amber-100",
          borderClass: "border-amber-200 hover:border-amber-400"
        },
        {
          value: "ion-exchange",
          title: topicMap["ion-exchange"]?.mainTitle || "Ion Exchange",
          subtitle: "Separation based on charge",
          icon: Droplet,
          accent: "emerald",
          badge: "Resins",
          badgeVariant: "secondary" as const,
          colorClass: "text-emerald-600",
          bgClass: "bg-emerald-50 hover:bg-emerald-100",
          borderClass: "border-emerald-200 hover:border-emerald-400"
        },
        {
          value: "size-exclusion",
          title: topicMap["size-exclusion"]?.mainTitle || "Size Exclusion",
          subtitle: "Molecular weight separation",
          icon: TestTube,
          accent: "orange",
          badge: "Filtration",
          badgeVariant: "secondary" as const,
          colorClass: "text-orange-600",
          bgClass: "bg-orange-50 hover:bg-orange-100",
          borderClass: "border-orange-200 hover:border-orange-400"
        },
      ],
    },
    {
      groupLabel: lang === "hi" ? "Testing Methods (Parikshan ke Tarike)" : "Testing Methods",
      groupIcon: ListChecks,
      topics: [
        {
          value: "testing-methods",
          title: topicMap["testing-methods"]?.mainTitle || "Test Methods",
          subtitle: "Applications in dairy & food industry",
          icon: ListChecks,
          accent: "red",
          badge: "Application",
          badgeVariant: "destructive" as const,
          colorClass: "text-red-600",
          bgClass: "bg-red-50 hover:bg-red-100",
          borderClass: "border-red-200 hover:border-red-400",
          wide: true
        },
        {
          value: "practical",
          title: topicMap.practical?.mainTitle || "Calculations & Troubleshooting",
          subtitle: "Rs, k, alpha, plates, Rf + checklist",
          icon: Activity,
          accent: "teal",
          badge: "New",
          badgeVariant: "secondary" as const,
          colorClass: "text-teal-600",
          bgClass: "bg-teal-50 hover:bg-teal-100",
          borderClass: "border-teal-200 hover:border-teal-400",
          wide: true
        },
      ],
    },
  ];
};

// ─────────────────────────────────────────────
// Main Modal Component
// ─────────────────────────────────────────────
export function ChromatographyModal({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const { t, language } = useLanguage();
  const lang = ((language ?? "hi") === "en" ? "en" : "hi") as "hi" | "en";
  const lbl = LABELS[lang];

  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const scrollPosition = useRef(0);

  const topicMap = {
    "hplc": t(hplcContent),
    "gc": t(gcContent),
    "tlc": t(tlcContent),
    "ion-exchange": t(ionExchangeContent),
    "size-exclusion": t(sizeExclusionContent),
    "testing-methods": t(testingMethodsContent),
    "practical": t(chromatographyPracticalContent),
  };

  const TOPIC_GROUPS = getTopicGroups(topicMap, lang) as any;
  const ALL_TOPICS = TOPIC_GROUPS.flatMap((g: any) => g.topics) as any[];

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setActiveTopic(null);
      scrollPosition.current = 0;
    }
    setIsOpen(open);
  };

  const selectedTopicInfo = ALL_TOPICS.find((tp: any) => tp.value === activeTopic);
  const selectedTopicData = activeTopic ? topicMap[activeTopic as keyof typeof topicMap] : null;

  const handleSelectTopic = (value: string) => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        scrollPosition.current = viewport.scrollTop;
      }
    }
    setActiveTopic(value);
  };

  const handleBack = () => {
    setActiveTopic(null);
  };

  useEffect(() => {
    if (!activeTopic && scrollAreaRef.current) {
      const timeoutId = setTimeout(() => {
        if (scrollAreaRef.current) {
          const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
          if (viewport) {
            viewport.scrollTop = scrollPosition.current;
          }
        }
      }, 50);
      return () => clearTimeout(timeoutId);
    }
  }, [activeTopic]);

  const totalTopics = ALL_TOPICS.length;

  const getDialogDescription = () => {
    if (selectedTopicData && selectedTopicData.description) return selectedTopicData.description;
    return lang === "hi" 
        ? "Dairy industry me use hone wali chromatography methods ko detail me samjho."
        : "Explore different chromatography methods used in the dairy industry.";
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {/* Global CSS for Strict HTML Boundary enforcement */}
      <style dangerouslySetInnerHTML={{ __html: `
        .strict-html-wrap {
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
        }
        .strict-html-wrap, .strict-html-wrap * {
          overflow-wrap: break-word !important;
          word-wrap: break-word !important;
          word-break: break-word !important;
          white-space: normal !important;
          max-width: 100% !important;
        }
      `}} />

      <DialogContent className="
        w-full h-[100dvh] max-w-full max-h-[100dvh] rounded-none
        sm:w-[95%] sm:h-[95dvh] sm:max-w-4xl sm:max-h-[95dvh] sm:rounded-2xl
        lg:max-w-6xl
        flex flex-col p-0 gap-0 overflow-hidden shadow-2xl
        [&>button]:!text-white
      ">
        {/* ── Top Header Bar ─────────────────────── */}
        <div className="bg-gradient-to-br from-slate-900 via-sky-900 to-slate-800 px-3 sm:px-6 py-2 sm:py-4 shrink-0 border-b border-white/10">
          <DialogHeader>
            <DialogTitle className="text-sm sm:text-xl md:text-2xl font-bold text-center text-white font-headline tracking-tight leading-tight">
              🧪 Chromatography Methods
            </DialogTitle>
            <DialogDescription className={`text-center text-sky-200/80 text-[10px] sm:text-sm line-clamp-1 px-2 mt-1 ${activeTopic ? "hidden sm:block" : "block"}`}>
              {selectedTopicInfo ? selectedTopicInfo.subtitle : getDialogDescription()}
            </DialogDescription>
          </DialogHeader>

          {/* Stats pills — hidden on mobile to save vertical space */}
          {!activeTopic && (
            <div className="hidden sm:flex flex-wrap justify-center gap-1.5 mt-2 sm:mt-3">
              <span className="inline-flex items-center gap-1 bg-white/10 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/20">
                <LayoutGrid className="w-3 h-3 shrink-0" /> {totalTopics} {lbl.topics}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/10 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/20">
                <FlaskConical className="w-3 h-3 shrink-0" /> 3 {lbl.modules}
              </span>
              <span className="inline-flex items-center gap-1 bg-sky-500/30 text-sky-200 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-sky-500/40">
                <Microscope className="w-3 h-3 shrink-0" /> {lbl.langPill}
              </span>
            </div>
          )}

          {/* Back button */}
          {activeTopic && selectedTopicInfo && (
            <div className="flex items-center gap-2 mt-1.5 sm:mt-2 min-w-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="text-white hover:bg-white/20 hover:text-white border border-white/30 rounded-lg shrink-0 text-xs px-2 h-6 sm:h-7"
              >
                <ArrowLeft className="w-3 h-3 mr-1" />
                {lbl.backToTopics}
              </Button>
              <div className="flex items-center gap-1.5 text-white/70 text-[10px] sm:text-xs min-w-0 overflow-hidden">
                <selectedTopicInfo.icon className="w-3 h-3 shrink-0" />
                <span className="font-medium truncate min-w-0">{selectedTopicInfo.title}</span>
                <Badge variant="secondary" className="text-[9px] px-1 py-0 shrink-0 hidden sm:inline-flex bg-white/20 text-white border-none">
                  {selectedTopicInfo.badge}
                </Badge>
              </div>
            </div>
          )}
        </div>

        {/* ── Content Area ───────────────────────── */}
        {selectedTopicInfo && selectedTopicData ? (

          /* ── Topic Detail View ─────────────────── */
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-auto bg-slate-50 strict-html-wrap">
            <div className="p-2 sm:p-4 md:p-6 max-w-5xl mx-auto w-full">
              <TopicContent content={selectedTopicData} accent={selectedTopicInfo.accent} />
{activeTopic === "hplc" && <HplcFlowDiagram />}
            </div>
          </div>

        ) : (

          /* ── Topic Grid / Home View ─────────────── */
          <div className="flex-1 min-h-0 overflow-hidden bg-slate-50/50">
            <ScrollArea className="h-full w-full" viewportRef={scrollAreaRef}>
              <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-7 max-w-6xl mx-auto min-w-0">
                <ChromatographyHomeVisuals lang={lang} />
                {TOPIC_GROUPS.map((group: any) => (
                  <div key={group.groupLabel}>

                    {/* Group header */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <group.groupIcon className="w-4 h-4 text-sky-500" />
                        <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-sky-600">
                          {group.groupLabel}
                        </h3>
                      </div>
                      <div className="flex-1 h-px bg-gradient-to-r from-sky-200 to-transparent" />
                      <span className="text-[10px] text-sky-600 font-medium tabular-nums bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100">
                        {lbl.topicsCount(group.topics.length)}
                      </span>
                    </div>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0">
                      {group.topics.map((topic: any) => (
                        <button
                          key={topic.value}
                          onClick={() => handleSelectTopic(topic.value)}
                          className={`
                            relative flex items-start p-3 sm:p-4 rounded-xl border-2 transition-all duration-200
                            text-left shadow-sm hover:shadow-md hover:-translate-y-1
                            ${topic.bgClass} ${topic.borderClass}
                            group w-full min-w-0 bg-white box-border
                            ${(topic as any).wide ? "sm:col-span-2 lg:col-span-3" : ""}
                          `}
                        >
                          {/* Icon */}
                          <div className={`p-2 sm:p-2.5 rounded-lg shadow-sm mr-3 shrink-0 transition-transform duration-200 group-hover:scale-110 bg-white border border-gray-100`}>
                            <topic.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${topic.colorClass}`} />
                          </div>

                          {/* Text */}
                          <div className="flex-1 min-w-0 overflow-hidden pt-0.5">
                            <div className="flex items-start gap-1.5 flex-wrap mb-1">
                              <span className="font-bold text-gray-800 text-[13px] sm:text-[15px] leading-tight break-words group-hover:text-black transition-colors">
                                {topic.title}
                              </span>
                              <Badge
                                variant={topic.badgeVariant}
                                className="text-[9px] px-1.5 py-0 shrink-0 hidden xs:inline-flex font-medium"
                              >
                                {topic.badge}
                              </Badge>
                            </div>
                            <p className="text-[10px] sm:text-xs text-gray-500 leading-snug line-clamp-2 break-words">
                              {topic.subtitle}
                            </p>
                          </div>

                          {/* Arrow */}
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ml-1 mt-1.5 transition-transform duration-200 group-hover:translate-x-1 ${topic.colorClass} opacity-50`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="h-6" />
              </div>
            </ScrollArea>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}