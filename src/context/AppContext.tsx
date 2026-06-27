import { createContext, useContext, useState, type ReactNode } from "react";

export const DEMO_MODE = true;

export type Language = "en" | "hi" | "hinglish";

export interface InterviewMessage {
  role: "ai" | "user";
  text: string;
}

export interface ExtractedSkill {
  name: string;
  level: "Beginner" | "Intermediate" | "Expert";
  years: number;
}

export interface GeneratedProfile {
  name: string;
  trade: string;
  location: string;
  yearsExperience: number;
  headline: string;
  bio: string;
  skills: ExtractedSkill[];
  languages: string[];
  specialities: string[];
  pastWork: { title: string; description: string }[];
}

interface AppState {
  selectedLanguage: Language | null;
  setSelectedLanguage: (l: Language) => void;
  interviewData: InterviewMessage[];
  setInterviewData: (m: InterviewMessage[]) => void;
  appendInterview: (m: InterviewMessage) => void;
  generatedProfile: GeneratedProfile | null;
  setGeneratedProfile: (p: GeneratedProfile) => void;
  trustScore: number;
  setTrustScore: (n: number) => void;
  demoMode: boolean;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [interviewData, setInterviewData] = useState<InterviewMessage[]>([]);
  const [generatedProfile, setGeneratedProfile] = useState<GeneratedProfile | null>(null);
  const [trustScore, setTrustScore] = useState<number>(0);

  return (
    <AppContext.Provider
      value={{
        selectedLanguage,
        setSelectedLanguage,
        interviewData,
        setInterviewData,
        appendInterview: (m) => setInterviewData((prev) => [...prev, m]),
        generatedProfile,
        setGeneratedProfile,
        trustScore,
        setTrustScore,
        demoMode: DEMO_MODE,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}