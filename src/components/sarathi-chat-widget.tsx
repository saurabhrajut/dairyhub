"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { BoldText } from "@/components/bold-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Loader2,
  Send,
  X,
  ArrowLeft,
  BrainCircuit,
  Upload,
  FileCheck,
  Sparkles,
  GraduationCap,
  Settings,
  ChevronRight,
  RotateCcw,
  User,
  CheckCircle2
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { Select } from "@/components/ui/select";
import { generateOfflineResponse } from "@/lib/my-offline-ai";
import { sarathiBrain } from "@/lib/my-offline-ai/brain";
import { selectOfflineQuestions, evaluateOfflineAnswer } from "@/lib/my-offline-ai/interview";

// --- Types ---

interface UIMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isQuestionAnswer?: boolean;
  question?: string;
  answer?: string;
  isPending?: boolean;
  timestamp: string;
}

type ChatMode = 'sarathi' | 'gyan-ai';
type GyanAITopic = 
  | 'Career Guidance in Food Industry' 
  | 'Interview Preparation';

// --- STYLES ---
const CONTENT_STYLES = `
  .strict-html-wrap {
    box-sizing: border-box !important;
  }
  .strict-html-wrap * {
    overflow-wrap: break-word !important;
    word-wrap: break-word !important;
    word-break: break-word !important;
    box-sizing: border-box !important;
  }
`;

// --- Offline AI Helper Functions ---

// Simple PDF text extraction using canvas approach
async function extractPDFText(file: File): Promise<string> {
    try {
      const pdfjs = await import('pdfjs-dist');
      
      if (typeof window !== 'undefined') {
        pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      }
      
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        fullText += pageText + '\n';
      }
      
      return fullText.trim() || 'PDF text extraction completed but no text found. Please ensure your PDF contains selectable text.';
    } catch (error) {
      console.error('PDF extraction error:', error);
      return `Unable to extract text from PDF. Please try a different file or ensure the PDF contains selectable text. Error: ${error}`;
    }
  }

// Extract text from DOC/DOCX using mammoth
async function extractDocText(file: File): Promise<string> {
  try {
    const mammoth = await import('mammoth');
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value.trim() || 'Document parsed but no text found.';
  } catch (error) {
    console.error('DOC extraction failed:', error);
    return `Unable to extract text from document. Error: ${error}`;
  }
}

// Unified resume parser
async function parseResumeOffline(file: File): Promise<string> {
  const fileType = file.type;
  const fileName = file.name.toLowerCase();
  
  if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
    return await extractPDFText(file);
  } else if (
    fileType === 'application/msword' || 
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileName.endsWith('.doc') ||
    fileName.endsWith('.docx')
  ) {
    return await extractDocText(file);
  } else {
    throw new Error('Unsupported file type. Please upload PDF, DOC, or DOCX.');
  }
}

// --- Expert / Interview server API (free chain: Kilo -> GrexLabs -> offline) ---
async function callExpertAPI(payload: Record<string, any>): Promise<any> {
  const res = await fetch('/api/expert', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(90000),
  });
  if (!res.ok) throw new Error('expert api unavailable');
  return res.json();
}

// Sarathi AI - Friendly Assistant (hybrid: free server API, else offline brain)
async function sarathiAIOffline(
  userName: string,
  gender: string,
  question: string,
  language: string,
  history: Array<{ role: string; content: string }>
): Promise<string> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, language, userName, history: history.slice(-6) }),
      signal: AbortSignal.timeout(90000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.text) {
        const links = (data.links || []).map((l: any) => `\n🔗 ${l.label}: ${l.href}`).join('');
        return data.text + links;
      }
    }
    throw new Error('chat api unavailable');
  } catch {
    // Offline / Android bundle / API down — Sarathi brain answers locally.
    const brain = sarathiBrain(question, language, userName);
    const links = brain.links.map((l) => `\n🔗 ${l.label}: ${l.href}`).join('');
    return brain.text + links;
  }
}

// Gyan AI - Domain Expert (free API chain, offline fallback, no key needed)
async function gyanAIOffline(
  topic: string,
  question: string,
  language: string,
  history: Array<{ role: string; content: string }>
): Promise<string> {
  try {
    const data = await callExpertAPI({ mode: 'expert', topic, question, language, history: history.slice(-6) });
    if (data?.text) return data.text;
    throw new Error('empty');
  } catch {
    const messages = [...history, { role: "user", content: question }];
    return await generateOfflineResponse(messages, `Expert in ${topic}`, "User", "other", language);
  }
}

// Interview Preparation - resume-tailored mock interview (free chain + offline bank)
async function interviewPrepperOffline(
  resumeText: string,
  experienceLevel: string,
  language: string,
  opts: { role?: string; companyType?: string; difficulty?: string } = {}
): Promise<{ questions: Array<{ question: string; answer: string; keyTerms?: string[] }>; skills: string[]; source: string }> {
  try {
    const data = await callExpertAPI({
      mode: 'interview-start',
      resumeText,
      experienceLevel,
      language,
      role: opts.role || 'QA',
      companyType: opts.companyType || 'Dairy plant',
      difficulty: opts.difficulty || 'Medium',
    });
    if (Array.isArray(data?.questions) && data.questions.length >= 3) {
      return { questions: data.questions, skills: data.skills || [], source: data.source || 'free-api' };
    }
    throw new Error('empty');
  } catch {
    const selected = selectOfflineQuestions(resumeText, experienceLevel, opts.role || 'QA', 5);
    return {
      questions: selected.map((q) => ({
        question: language === 'Hinglish' ? q.q_hinglish : q.q_en,
        answer: language === 'Hinglish' ? q.a_hinglish : q.a_en,
        keyTerms: q.keyTerms,
      })),
      skills: [],
      source: 'offline-bank',
    };
  }
}

async function interviewFeedback(
  question: string,
  modelAnswer: string,
  userAnswer: string,
  language: string,
  role: string,
  resumeText: string,
  offlineQuestion?: any
): Promise<string> {
  try {
    const data = await callExpertAPI({
      mode: 'interview-feedback',
      question,
      modelAnswer,
      userAnswer,
      language,
      role,
      resumeText: resumeText.slice(0, 4000),
    });
    if (data?.text) return data.text;
    throw new Error('empty');
  } catch {
    if (offlineQuestion) return evaluateOfflineAnswer(offlineQuestion, userAnswer, resumeText, language).feedback;
    return language === 'Hinglish'
      ? `Achha effort hai dost! Model answer points se compare karke practice karo:\n\n${modelAnswer}`
      : `Good effort! Compare with the model answer points and practice:\n\n${modelAnswer}`;
  }
}

export interface SarathiChatWidgetProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function SarathiChatWidget({ isOpen: propIsOpen = true, onClose }: SarathiChatWidgetProps = {}) {
  const [activeMode, setActiveMode] = useState<ChatMode>('sarathi');

  return (
    <div className="flex flex-col h-full w-full bg-slate-50 relative overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: CONTENT_STYLES }} />
      <ChatInterface 
        isOpen={propIsOpen}
        onClose={onClose || (() => {})} 
        activeMode={activeMode} 
        setActiveMode={setActiveMode} 
      />
    </div>
  );
}

// --- Internal Logic Component ---

function ChatInterface({ isOpen, onClose, activeMode, setActiveMode }: { isOpen: boolean; onClose: () => void; activeMode: ChatMode; setActiveMode: (m: ChatMode) => void }) {
  const { user } = useAuth();
  const { toast } = useToast();
   
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [history, setHistory] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState(() => (typeof window !== 'undefined' && localStorage.getItem('sarathi_language')) || 'Hinglish');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Gyan AI Specifics
  const [selectedTopic, setSelectedTopic] = useState<GyanAITopic | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<'Fresher Student' | 'Experienced Person'>('Fresher Student');
  const [interviewMode, setInterviewMode] = useState<'online' | 'offline'>('online');
  const [offlineQuestions, setOfflineQuestions] = useState<any[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [isProcessingResume, setIsProcessingResume] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [pastedResume, setPastedResume] = useState("");
  const [targetRole, setTargetRole] = useState('QA');
  const [companyType, setCompanyType] = useState('Dairy plant');
  const [difficulty, setDifficulty] = useState('Medium');
  const [interviewQueue, setInterviewQueue] = useState<Array<{ question: string; answer: string; keyTerms?: string[]; offline?: any }>>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [settingsApiKey, setSettingsApiKey] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>(['CLR 28 fat 4.5 SNF kitna?', 'Doodh me milawat kaise check karein?', 'Paneer kaise banta hai?']);
  const [sarathiMode, setSarathiMode] = useState<'online' | 'offline'>('online');

  // Sync API Key from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const key = localStorage.getItem('dairyhub_api_key') || localStorage.getItem('dairyhub_gemini_api_key') || "";
      setSettingsApiKey(key);
    }
  }, [isOpen]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const languageRef = useRef(language);
  languageRef.current = language;

  // --- Helpers ---

  const getCacheKey = useCallback(() => {
    if (!user) return null;
    const topicKey = activeMode === 'gyan-ai' && selectedTopic ? `_${selectedTopic}` : '';
    return `chat_offline_v1_${activeMode}${topicKey}_${user.uid}`;
  }, [activeMode, selectedTopic, user]);

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, []);

  const triggerWelcomeMessage = useCallback(() => {
    if (!user) return;
    const isHinglish = languageRef.current === 'Hinglish';
    const gender = user.gender || 'other';
    let genderTerm = '';
    if (isHinglish) {
      if (gender === 'male') genderTerm = 'Bhai';
      else if (gender === 'female') genderTerm = 'Behen';
      else genderTerm = 'Dost';
    } else {
      if (gender === 'male') genderTerm = 'bro';
      else if (gender === 'female') genderTerm = 'dear';
      else genderTerm = 'friend';
    }
    
    const welcomeText = isHinglish 
      ? `Namaste ${user.displayName?.split(' ')[0] || 'Champion'} ${genderTerm}! 🚀 Main hoon **Sarathi** - aapka friendly AI companion. Batao aaj kya chill chat karein? 😉`
      : `Hello ${user.displayName?.split(' ')[0] || 'Champion'} ${genderTerm}! 🚀 I am **Sarathi** - your friendly AI companion. Ready to chat? 😉`;

    const welcomeMsg: UIMessage = {
        id: 'welcome',
        role: 'assistant',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    setMessages([welcomeMsg]);
    setHistory([]);
    setTimeout(scrollToBottom, 100);
  }, [user, scrollToBottom]);

  // --- Effects ---

  useEffect(() => {
    setMessages([]);
    setHistory([]);
    setResumeFile(null);
    setFileName("");
    setResumeText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    
    if (!isOpen || !user) return;
    
    const cacheKey = getCacheKey();
    const cached = cacheKey ? localStorage.getItem(cacheKey) : null;

    if (cached && !(activeMode === 'gyan-ai' && selectedTopic === 'Interview Preparation')) {
        try {
            const data = JSON.parse(cached);
            const savedTime = data.timestamp || 0;
            const now = Date.now();
            const twentyFourHours = 24 * 60 * 60 * 1000;
            
            if (now - savedTime > twentyFourHours) {
                if (cacheKey) localStorage.removeItem(cacheKey);
                if (activeMode === 'sarathi') {
                    setTimeout(triggerWelcomeMessage, 400);
                } else if (selectedTopic) {
                    setTimeout(() => startTopicChat(selectedTopic), 400);
                }
            } else {
                setMessages(data.messages || []);
                setHistory(data.history || []);
                setTimeout(scrollToBottom, 100);
            }
        } catch (e) {
            console.error('Error parsing cached chat:', e);
            if (activeMode === 'sarathi') {
                setTimeout(triggerWelcomeMessage, 400);
            }
        }
    } else if (activeMode === 'sarathi') {
         setTimeout(triggerWelcomeMessage, 400);
    }
  }, [isOpen, activeMode, selectedTopic, user, getCacheKey, scrollToBottom, triggerWelcomeMessage]);

  useEffect(() => {
    const cacheKey = getCacheKey();
    if (cacheKey && messages.length > 0 && !(activeMode === 'gyan-ai' && selectedTopic === 'Interview Preparation')) {
        localStorage.setItem(cacheKey, JSON.stringify({ 
            messages, 
            history,
            timestamp: Date.now()
        }));
    }
  }, [messages, history, getCacheKey, activeMode, selectedTopic]);

  useEffect(() => scrollToBottom(), [messages, isLoading, scrollToBottom]);

  // --- Handlers ---

  const handleSendMessage = async (textOverride?: string) => {
    const query = textOverride || input.trim();
    if (!query || isLoading) return;

    const userMsg: UIMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const newHistory = [...history, { role: 'user', content: query }];
    setHistory(newHistory);

    try {
        let responseText = '';
        let qaMessages: UIMessage[] = [];
        let followUpText = '';
        
        if (activeMode === 'sarathi') {
            if (sarathiMode === 'offline') {
                responseText = await generateOfflineResponse(
                    newHistory,
                    "Sarathi friendly assistant",
                    user?.displayName || 'User',
                    user?.gender || 'other',
                    languageRef.current
                );
            } else {
                setSuggestions(sarathiBrain(query, languageRef.current, user?.displayName || 'Dost').suggestions);
                responseText = await sarathiAIOffline(
                    user?.displayName || 'User',
                    user?.gender || 'other',
                    query,
                    languageRef.current,
                    newHistory
                );
            }
        } else {
            if (selectedTopic === 'Interview Preparation') {
                const currentQ = interviewQueue[currentQuestionIdx];
                if (!currentQ) {
                    responseText = languageRef.current === 'Hinglish'
                      ? "Interview complete ho gaya dost! Fresh start ke liye Reset dabao, ya naya resume upload karke phir practice karo. All the best! 👍"
                      : "Interview completed! Press Reset for a fresh start, or upload a new resume and practice again. Best of luck! 👍";
                } else {
                    responseText = interviewMode === 'offline' && currentQ.offline
                      ? evaluateOfflineAnswer(currentQ.offline, query, resumeText, languageRef.current).feedback
                      : await interviewFeedback(currentQ.question, currentQ.answer, query, languageRef.current, targetRole, resumeText, currentQ.offline);
                    const nextIdx = currentQuestionIdx + 1;
                    if (nextIdx < interviewQueue.length) {
                        setCurrentQuestionIdx(nextIdx);
                        followUpText = languageRef.current === 'Hinglish'
                          ? `\n\n📝 **Agla sawal (Q${nextIdx + 1}/${interviewQueue.length}):**\n${interviewQueue[nextIdx].question}`
                          : `\n\n📝 **Next question (Q${nextIdx + 1}/${interviewQueue.length}):**\n${interviewQueue[nextIdx].question}`;
                    } else {
                        followUpText = languageRef.current === 'Hinglish'
                          ? `\n\n🎉 **Mock Interview Complete!** Tumne saare ${interviewQueue.length} sawal diye. Feedback points ko zor se bol-bol kar practice karo, real interview me confidence dikhega. All the best dost! 👍`
                          : `\n\n🎉 **Mock Interview Complete!** You answered all ${interviewQueue.length} questions. Practice the feedback points out loud and you will walk in confident. Best of luck! 👍`;
                        setCurrentQuestionIdx(nextIdx);
                    }
                }
            } else {
                responseText = await gyanAIOffline(
                    selectedTopic!,
                    query,
                    languageRef.current,
                    newHistory
                );
            }
        }

        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        if (qaMessages.length > 0) {
            setMessages(prev => [...prev, ...qaMessages]);
            if (followUpText) {
                setMessages(prev => [...prev, {
                    id: `followup-${Date.now()}`,
                    role: 'assistant',
                    text: followUpText,
                    timestamp
                }]);
            }
        } else if (responseText) {
            setMessages(prev => [...prev, {
                id: `ai-${Date.now()}`,
                role: 'assistant',
                text: responseText,
                timestamp
            }]);
            if (followUpText) {
                setMessages(prev => [...prev, {
                    id: `followup-${Date.now()}`,
                    role: 'assistant',
                    text: followUpText,
                    timestamp
                }]);
            }
        }

        setHistory(prev => [...prev, { role: 'assistant', content: responseText || followUpText || '' }]);

    } catch (error: any) {
        console.error('AI Error:', error);
        const errorMessage = error.message || 'Unknown error';
        let displayErrorText = `⚠️ Kuch gadbad ho gayi dost: ${errorMessage}. Ek baar phir try karo, offline mode bhi available hai.`;
        setMessages(prev => [...prev, {
            id: `error-${Date.now()}`,
            role: 'assistant',
            text: displayErrorText,
            timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }]);
    } finally {
        setIsLoading(false);
        setTimeout(() => inputRef.current?.focus(), 150);
    }
  };

  // File Upload Handler
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        
        if (file.size > 5 * 1024 * 1024) {
            toast({
                variant: "destructive",
                title: "File too large",
                description: "Max 5MB please! 📏",
            });
            e.target.value = "";
            return;
        }

        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const fileName = file.name.toLowerCase();
        if (!allowedTypes.includes(file.type) && !fileName.match(/\.(doc|docx|pdf)$/)) {
            toast({
                variant: "destructive",
                title: "Invalid File Type",
                description: "PDF or Word only please! 📄",
            });
            e.target.value = "";
            return;
        }

        setResumeFile(file);
        setFileName(file.name);
        
        toast({
            title: "✅ Resume Ready",
            description: `"${file.name}" loaded successfully!`,
            className: "bg-emerald-50 border-emerald-200"
        });
    }
  };

  const startInterview = async () => {
      if (!resumeFile && pastedResume.trim().length < 50) return;
      setIsProcessingResume(true);
      try {
          const extractedText = resumeFile ? await parseResumeOffline(resumeFile) : pastedResume.trim();
          setResumeText(extractedText);
          if (!extractedText || extractedText.length < 50) {
            throw new Error("Resume text too short. Upload a readable PDF/DOCX or paste your resume text.");
          }
          const isHinglish = languageRef.current === 'Hinglish';
          let queue: Array<{ question: string; answer: string; keyTerms?: string[]; offline?: any }> = [];
          let skillsNote = '';
          if (interviewMode === 'offline') {
              const selectedQs = selectOfflineQuestions(extractedText, experienceLevel, targetRole, 5);
              queue = selectedQs.map((q) => ({
                question: isHinglish ? q.q_hinglish : q.q_en,
                answer: isHinglish ? q.a_hinglish : q.a_en,
                keyTerms: q.keyTerms,
                offline: q,
              }));
          } else {
              const result = await interviewPrepperOffline(extractedText, experienceLevel, languageRef.current, {
                role: targetRole, companyType, difficulty,
              });
              queue = result.questions;
              if (result.skills.length) skillsNote = isHinglish
                ? `\n\nResume me mile skills: **${result.skills.join(', ')}** — sawal inhi par tailored hain.`
                : `\n\nSkills spotted in your resume: **${result.skills.join(', ')}** — questions are tailored to these.`;
          }
          if (queue.length === 0) throw new Error("No questions available. Please try again.");
          setInterviewQueue(queue);
          setOfflineQuestions(queue.map((q) => q.offline).filter(Boolean));
          setCurrentQuestionIdx(0);
          const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
          const welcomeMsg: UIMessage = {
              id: 'interview-welcome',
              role: 'assistant',
              text: (isHinglish
                ? `🎯 **Mock Interview Shuru!** ${targetRole} role, ${companyType}, ${difficulty} level — kul ${queue.length} sawal, ek-ek karke. Jawab naturally likho, main har jawab par score, feedback aur model answer dunga.${skillsNote}\n\n**Pehla sawal (Q1/${queue.length}):**`
                : `🎯 **Mock Interview Started!** ${targetRole} role, ${companyType}, ${difficulty} level — ${queue.length} questions, one at a time. Answer naturally and I will give score, feedback and a model answer after each.${skillsNote}\n\n**First question (Q1/${queue.length}):**`),
              timestamp
          };
          const qMsg: UIMessage = { id: 'interview-q-0', role: 'assistant', text: queue[0].question, timestamp };
          setMessages([welcomeMsg, qMsg]);
          setHistory([
              { role: 'assistant', content: welcomeMsg.text },
              { role: 'assistant', content: qMsg.text }
          ]);
          toast({ title: "🚀 Mock Interview Started!", description: "Answer the first question above.", className: "bg-green-50 border-green-200" });
      } catch (err: any) {
          toast({ variant: "destructive", title: "⚠️ Setup Error", description: err.message || "Resume analysis failed. Try again." });
      } finally {
          setIsProcessingResume(false);
      }
  };

  const resetInterview = () => {
      setMessages([]);
      setHistory([]);
      setResumeFile(null);
      setFileName("");
      setResumeText("");
      setOfflineQuestions([]);
      setInterviewQueue([]);
      setPastedResume("");
      setCurrentQuestionIdx(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
      
      toast({
          title: "🔄 Interview Reset",
          description: "Ready for a fresh start! Upload your resume again.",
          className: "bg-blue-50 border-blue-200"
      });
  };

  const startTopicChat = async (topic: GyanAITopic) => {
      setSelectedTopic(topic);
      if (topic === 'Interview Preparation') return;

      setIsLoading(true);
      try {
          const introText = await gyanAIOffline(
              topic,
              `Introduce yourself as the ultimate ${topic} expert and share 3 key ways you can help.`,
              languageRef.current,
              []
          );
          
          setMessages([{
              id: 'intro',
              role: 'assistant',
              text: introText,
              timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
          }]);
      } catch (e: any) {
          console.error(e);
          let errMsg = e.message || "Expert start nahi ho paya, ek baar phir try karo.";
          toast({
              variant: "destructive",
              title: "Connection Error",
              description: errMsg
          });
      } finally {
          setIsLoading(false);
      }
  };

  // --- Renders ---

  const isGyanHome = activeMode === 'gyan-ai' && !selectedTopic;
  // Resume Builder handoff: prefill pasted resume for mock interview
  useEffect(() => {
    if (activeMode === 'gyan-ai' && selectedTopic === 'Interview Preparation') {
      try { const t = localStorage.getItem('dairyhub_resume_for_interview'); if (t && !pastedResume) setPastedResume(t); } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, selectedTopic]);

  const isInterviewSetup = activeMode === 'gyan-ai' && selectedTopic === 'Interview Preparation' && messages.length === 0;

  return (
    <div className="flex flex-col h-full w-full bg-slate-50 relative overflow-hidden">
        {/* Settings Overlay — free chain, no key needed */}
        {showSettings && (
            <div className="absolute inset-0 bg-white z-30 flex flex-col p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                    <h3 className="text-base font-bold text-slate-800">Sarathi / Expert AI</h3>
                    <Button variant="ghost" size="icon" onClick={() => setShowSettings(false)} className="rounded-full">
                        <X className="w-5 h-5 text-slate-500" />
                    </Button>
                </div>
                <div className="flex-1 space-y-3 text-sm text-slate-600 leading-relaxed">
                    <p><strong className="text-slate-800">Koi API key nahi chahiye.</strong> Sarathi, Expert aur Interview Prep free AI chain par chalte hain — ek free service band ho to dusri, sab band ho to offline dimaag jawab deta hai. Isliye ye kabhi rukta nahi.</p>
                    <p>Language neeche wale selector se badlo: <strong>Hinglish</strong> ya <strong>English</strong>.</p>
                    <p className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">Privacy: resume text sirf sawal banane ke liye use hota hai, server par store nahi hota.</p>
                </div>
                <Button onClick={() => setShowSettings(false)} className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold">Samajh Gaya</Button>
            </div>
        )}

        {/* Header */}
        <div className="px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between shrink-0 shadow-md transition-all duration-500 border-b border-white/10 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white z-20">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                {activeMode === 'gyan-ai' && (
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => {
                            setSelectedTopic(null);
                            setActiveMode('sarathi');
                        }} 
                        className="h-9 w-9 -ml-1 hover:bg-white/20 text-white transition-all rounded-full"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                )}
                
                <div className="relative flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl border border-white/30 shadow-md flex-shrink-0 overflow-hidden bg-white/20">
                        <img 
                            src="https://firebasestorage.googleapis.com/v0/b/dhenuguide.firebasestorage.app/o/IMG_6535%20(2).jpg?alt=media&token=5843169c-b4d5-4e04-b2be-3ab1a49af457"
                            alt="Sarathi Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="min-w-0">
                        <h3 className="font-bold text-[15px] sm:text-base leading-tight truncate font-headline tracking-tight">
                            {activeMode === 'sarathi' ? '💬 Sarathi Chat Bot' : (selectedTopic || 'DairyHub Expert Bot')}
                        </h3>
                        <p className="text-[10px] sm:text-xs font-medium opacity-80 leading-tight text-indigo-200/90">
                            {activeMode === 'sarathi' ? 'Friendly Companion' : 'Domain Expert'}
                        </p>
                    </div>
                    <div className="w-2 h-2 bg-emerald-400 border border-white/50 rounded-full animate-pulse ml-auto shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                </div>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                 {activeMode === 'sarathi' && (
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => {
                            setActiveMode('gyan-ai');
                            setSelectedTopic('Interview Preparation');
                        }}
                        className="h-8 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[10px] sm:text-xs px-2 sm:px-3 rounded-lg shadow-sm font-semibold transition-all"
                    >
                        <Sparkles className="w-3.5 h-3.5 mr-1 text-yellow-300" />
                        Experts
                    </Button>
                 )}
                <Button
                    variant="ghost"
                    size="icon"
                    title="Clear chat"
                    onClick={() => { setMessages([]); setHistory([]); const k = getCacheKey(); if (k) localStorage.removeItem(k); triggerWelcomeMessage(); }}
                    className="h-9 w-9 rounded-xl hover:bg-white/20 text-white transition-all"
                >
                    <RotateCcw className="w-4 h-4" />
                </Button>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setShowSettings(!showSettings)} 
                    className="h-9 w-9 rounded-xl hover:bg-white/20 text-white transition-all"
                >
                    <Settings className="w-4 h-4" />
                </Button>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onClose} 
                    className="h-9 w-9 rounded-xl hover:bg-white/20 hover:text-red-400 text-white transition-all"
                >
                    <X className="w-5 h-5" />
                </Button>
            </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
            
            {/* Gyan AI Topic Selection */}
            {isGyanHome && (
                <ScrollArea className="flex-1 bg-slate-50/50">
                    <div className="p-4 sm:p-6 space-y-6 text-center max-w-md mx-auto">
                        <div className="space-y-2 mt-4">
                            <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-headline">
                                Choose Your Expert
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                                DairyHub specialized knowledge for your career journey
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
                            {[
                                { id: 'Career Guidance in Food Industry', icon: GraduationCap, color: 'from-emerald-400 to-teal-500', bgLight: 'bg-emerald-50 hover:bg-emerald-100', border: 'border-emerald-200' },
                            ].map((topic) => (
                                <button
                                    key={topic.id}
                                    onClick={() => startTopicChat(topic.id as GyanAITopic)}
                                    className="group relative flex flex-col items-center justify-center p-4 sm:p-5 bg-white hover:shadow-md rounded-2xl border border-gray-100 hover:border-indigo-200 text-center aspect-square transition-all duration-200 active:scale-95 box-border w-full col-span-2 sm:col-span-1"
                                >
                                    <div className={cn("absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity", topic.bgLight)} />
                                    
                                    <span className="absolute top-2 right-2 z-20">
                                      <Badge variant="secondary" className="text-[9px] px-1.5 py-0 font-bold leading-4 border bg-blue-100 text-blue-700 border-blue-200">
                                        DairyHub Expert
                                      </Badge>
                                    </span>

                                    <div className="relative z-10">
                                      <div className={cn("p-3 rounded-xl bg-gradient-to-br text-white mb-3 shadow-sm transition-transform duration-300 group-hover:shadow-md", topic.color)}>
                                        <topic.icon className="w-6 h-6" />
                                      </div>
                                    </div>
                                    <span className="relative z-10 font-bold text-xs sm:text-sm font-headline text-slate-700 group-hover:text-slate-900 transition-colors leading-tight line-clamp-2 px-1">
                                      {topic.id.split(' in ')[0]}
                                    </span>
                                    <ChevronRight className="absolute bottom-1 right-1 h-3 w-3 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <Sparkles className="absolute top-1 right-1 h-2.5 w-2.5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all group-hover:rotate-12" />
                                </button>
                            ))}

                            <button
                                onClick={() => setSelectedTopic('Interview Preparation')}
                                className="group relative flex flex-col items-center justify-center p-4 sm:p-5 bg-white hover:shadow-md rounded-2xl border border-gray-100 hover:border-indigo-200 text-center aspect-square transition-all duration-200 active:scale-95 box-border w-full col-span-2 sm:col-span-1"
                            >
                                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-50 hover:bg-indigo-100" />
                                
                                <span className="absolute top-2 right-2 z-20">
                                  <Badge variant="secondary" className="text-[9px] px-1.5 py-0 font-bold leading-4 border bg-purple-100 text-purple-700 border-purple-200">
                                    Mock Interview
                                  </Badge>
                                </span>

                                <div className="relative z-10">
                                  <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-3 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md">
                                    <BrainCircuit className="w-6 h-6" />
                                  </div>
                                </div>
                                <span className="relative z-10 font-bold text-xs sm:text-sm font-headline text-slate-700 group-hover:text-slate-900 transition-colors leading-tight line-clamp-2 px-1">
                                  Interview Prep
                                </span>
                                <ChevronRight className="absolute bottom-1 right-1 h-3 w-3 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <Sparkles className="absolute top-1 right-1 h-2.5 w-2.5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all group-hover:rotate-12" />
                            </button>
                        </div>
                    </div>
                </ScrollArea>
            )}

            {/* Interview Prep Setup Screen */}
            {isInterviewSetup && (
                <ScrollArea className="flex-1 bg-slate-50/50">
                    <div className="p-4 sm:p-6 space-y-5 max-w-md mx-auto">
                        <div className="text-center space-y-1">
                            <h3 className="text-lg font-bold text-slate-800 font-headline">
                                🎯 Mock Interview Setup
                            </h3>
                            <p className="text-xs text-slate-500">
                                Resume se tailored sawal — upload ya paste karo. Resume server par store nahi hota.
                            </p>
                        </div>

                        {/* File Upload Box */}
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                                1. Upload Resume (PDF/DOCX)
                            </label>
                            
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                onChange={handleFileSelect}
                                accept=".pdf,.doc,.docx"
                                className="hidden"
                            />

                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className={cn(
                                    "border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-300",
                                    resumeFile 
                                        ? "border-emerald-400 bg-emerald-50/50" 
                                        : "border-slate-300 hover:border-indigo-400 bg-white hover:bg-indigo-50/30"
                                )}
                            >
                                {resumeFile ? (
                                    <div className="flex items-center justify-center gap-3">
                                        <FileCheck className="w-8 h-8 text-emerald-600 shrink-0" />
                                        <div className="text-left min-w-0">
                                            <p className="text-xs font-bold text-slate-800 truncate">{fileName}</p>
                                            <p className="text-[10px] text-emerald-600 font-medium">Ready for AI analysis</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                                        <div>
                                            <p className="text-xs font-bold text-slate-700">Click to upload resume</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">PDF, DOC, DOCX (Max 5MB)</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                                Ya resume text paste karo
                            </label>
                            <textarea
                                value={pastedResume}
                                onChange={(e) => setPastedResume(e.target.value)}
                                placeholder="Apna resume text yahan paste karo (skills, experience, projects)..."
                                className="w-full h-24 text-xs p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-700 uppercase block">Role</label>
                                <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)} className="w-full h-9 text-xs font-semibold bg-white border border-slate-200 rounded-xl px-2">
                                    {['QA','Production','Lab','R&D','FSO','Dairy Plant'].map((r) => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-700 uppercase block">Company</label>
                                <select value={companyType} onChange={(e) => setCompanyType(e.target.value)} className="w-full h-9 text-xs font-semibold bg-white border border-slate-200 rounded-xl px-2">
                                    {['Dairy plant','FMCG / Food','Cooperative federation','MNC','Govt / FSO','Startup'].map((r) => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-700 uppercase block">Level</label>
                                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full h-9 text-xs font-semibold bg-white border border-slate-200 rounded-xl px-2">
                                    {['Easy','Medium','Hard'].map((r) => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Experience Level Selector */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                                2. Select Experience Level
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { id: 'Fresher Student', label: '🎓 Student / Fresher' },
                                    { id: 'Experienced Person', label: '💼 Experienced (1+ Yrs)' }
                                ].map(level => (
                                    <button
                                        key={level.id}
                                        onClick={() => setExperienceLevel(level.id as any)}
                                        className={cn(
                                            "p-3 rounded-xl border text-xs font-bold text-center transition-all",
                                            experienceLevel === level.id 
                                                ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm" 
                                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                        )}
                                    >
                                        {level.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Mode Switcher */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                                3. Mode Selection
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => setInterviewMode('offline')}
                                    className={cn(
                                        "p-2.5 rounded-xl border text-xs font-bold text-center transition-all",
                                        interviewMode === 'offline' 
                                            ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm" 
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    ⚡ Fast Offline Mode
                                </button>
                                <button
                                    onClick={() => setInterviewMode('online')}
                                    className={cn(
                                        "p-2.5 rounded-xl border text-xs font-bold text-center transition-all",
                                        interviewMode === 'online' 
                                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm" 
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    🌐 Free Online AI (no key)
                                </button>
                            </div>
                        </div>

                        {/* Start Button */}
                        <Button
                            onClick={startInterview}
                            disabled={(!resumeFile && pastedResume.trim().length < 50) || isProcessingResume}
                            className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/25 transition-all text-sm"
                        >
                            {isProcessingResume ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Analyzing Resume...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4 mr-2" />
                                    Start Interview Simulation
                                </>
                            )}
                        </Button>
                    </div>
                </ScrollArea>
            )}

            {/* Chat Message Scroll Area */}
            {(!isGyanHome && !isInterviewSetup) && (
                <div ref={scrollRef} className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-50/30">
                    {messages.map((msg) => (
                        <div key={msg.id} className="space-y-2">
                            {msg.isQuestionAnswer ? (
                                <div className="bg-white border border-indigo-100 rounded-2xl p-4 shadow-sm space-y-3 my-2">
                                    <div className="flex items-start gap-2">
                                        <Badge className="bg-indigo-600 text-white text-[10px] shrink-0 mt-0.5">
                                            Question
                                        </Badge>
                                        <p className="text-xs font-bold text-slate-800 leading-relaxed">
                                            {msg.question}
                                        </p>
                                    </div>
                                    
                                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                                            Sample Model Answer:
                                        </span>
                                        <p className="text-slate-700 leading-relaxed font-sans text-xs">
                                            {msg.answer}
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className={cn(
                                    "flex flex-col max-w-[85%] rounded-2xl p-3 shadow-sm text-xs transition-all",
                                    msg.role === 'user' 
                                      ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white ml-auto rounded-tr-none" 
                                      : "bg-white border border-slate-200/80 text-slate-800 mr-auto rounded-tl-none shadow-slate-100"
                                )}>
                                    <span className="whitespace-pre-wrap leading-relaxed"><BoldText text={msg.text} /></span>
                                    <span className="flex items-center gap-2 mt-1 self-end">
                                        {msg.role === 'assistant' && (
                                            <button onClick={() => navigator.clipboard?.writeText(msg.text)} className="text-[9px] font-bold opacity-60 hover:opacity-100">Copy</button>
                                        )}
                                        <span className="text-[8px] opacity-70">{msg.timestamp}</span>
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                    
                    {isLoading && (
                        <div className="flex items-center gap-2 text-xs text-slate-500 p-3 bg-white rounded-2xl border border-slate-200 mr-auto max-w-[60%] shadow-sm animate-pulse">
                            <Loader2 className="h-4 w-4 animate-spin text-indigo-600 shrink-0" />
                            <span className="font-medium">Sarathi is thinking...</span>
                        </div>
                    )}
                </div>
            )}

            {/* Controls Bar for Active Interview */}
            {(activeMode === 'gyan-ai' && selectedTopic === 'Interview Preparation' && messages.length > 0) && (
                <div className="px-3 py-2 bg-indigo-50/80 border-t border-indigo-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-semibold text-indigo-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Mock Interview • {targetRole} • Q{Math.min(currentQuestionIdx + 1, interviewQueue.length)}/{interviewQueue.length}
                    </span>
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={resetInterview}
                        className="h-7 text-[10px] font-bold text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                        <RotateCcw className="w-3 h-3 mr-1" />
                        Reset Interview
                    </Button>
                </div>
            )}

            {activeMode === 'sarathi' && suggestions.length > 0 && (
                <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto shrink-0">
                    {suggestions.map((sug) => (
                        <button key={sug} onClick={() => handleSendMessage(sug)} disabled={isLoading}
                            className="whitespace-nowrap text-[11px] font-semibold px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 active:scale-95 transition-all">
                            {sug}
                        </button>
                    ))}
                </div>
            )}

            {/* Input Bar */}
            {(!isGyanHome && !isInterviewSetup) && (
                <div className="p-3 border-t border-slate-200/80 bg-white flex items-center gap-2 shrink-0 z-10 shadow-lg">
                    {/* Language Selector Dropdown */}
                    <select
                        value={language}
                        onChange={(e) => { setLanguage(e.target.value); localStorage.setItem('sarathi_language', e.target.value); }}
                        className="h-9 px-2 text-[10px] font-bold bg-slate-100 border border-slate-200 text-slate-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                        <option value="English">EN</option>
                        <option value="Hinglish">Hinglish</option>
                    </select>

                    <Input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                        placeholder={activeMode === 'sarathi' ? 'Ask Sarathi AI...' : 'Ask expert or type answer...'}
                        className="flex-1 text-xs h-9 bg-slate-50 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
                    />
                    
                    <Button 
                        size="icon" 
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl h-9 w-9 flex items-center justify-center shrink-0 shadow-md transition-transform active:scale-95"
                        onClick={() => handleSendMessage()}
                        disabled={isLoading || !input.trim()}
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            )}

        </div>
    </div>
  );
}
