import type { GeneratedProfile, InterviewMessage, Language } from "../context/AppContext";

const hinglishScript: InterviewMessage[] = [
  { role: "ai", text: "Namaste! I'm here to help you build your Skill Wallet. No forms, no jargon — just a friendly chat. Ready?" },
  { role: "user", text: "Haan, ready hoon." },
  { role: "ai", text: "Great! Let's start simple — what's your name, and what kind of work do you do?" },
  { role: "user", text: "Mera naam Ramesh hai. Main electrician hoon, Jaipur mein kaam karta hoon." },
  { role: "ai", text: "Ramesh ji, namaste! How many years have you been doing electrical work?" },
  { role: "user", text: "Almost 12 saal ho gaye. Shuru mein helper tha, ab apna chhota team hai." },
  { role: "ai", text: "Wah! 12 years is serious experience. What kind of jobs do you usually take — homes, shops, factories?" },
  { role: "user", text: "Mostly residential — wiring, fan installation, MCB panels. Kabhi kabhi shops ka bhi karta hoon." },
  { role: "ai", text: "Got it. Have you worked with inverters or solar setups too?" },
  { role: "user", text: "Haan, inverter installation karta hoon. Solar thoda kam, but basic panels lagaye hain 3-4 ghar mein." },
  { role: "ai", text: "That's great. One last thing — what makes customers call you back?" },
  { role: "user", text: "Time pe aata hoon, clean kaam karta hoon, aur warranty deta hoon 6 mahine ki." },
  { role: "ai", text: "Beautiful. I have everything I need. Let me build your Skill Wallet now ✨" },
];

const englishScript: InterviewMessage[] = [
  { role: "ai", text: "Hello! I'm here to help you build your Skill Wallet. No forms, no jargon — just a friendly chat. Ready?" },
  { role: "user", text: "Yes, I'm ready." },
  { role: "ai", text: "Great! Let's start simple — what's your name, and what kind of work do you do?" },
  { role: "user", text: "My name is Ramesh. I'm an electrician and I work in Jaipur." },
  { role: "ai", text: "Nice to meet you, Ramesh. How many years have you been doing electrical work?" },
  { role: "user", text: "Almost 12 years now. I started as a helper, and now I have my own small team." },
  { role: "ai", text: "Wow, 12 years is serious experience. What kind of jobs do you usually take — homes, shops, factories?" },
  { role: "user", text: "Mostly residential — wiring, fan installation, MCB panels. Sometimes shops too." },
  { role: "ai", text: "Got it. Have you worked with inverters or solar setups as well?" },
  { role: "user", text: "Yes, I do inverter installations. Solar a bit less, but I've put up basic panels in 3-4 homes." },
  { role: "ai", text: "That's great. One last thing — what makes customers call you back?" },
  { role: "user", text: "I arrive on time, I do clean work, and I give a 6-month warranty." },
  { role: "ai", text: "Beautiful. I have everything I need. Let me build your Skill Wallet now ✨" },
];

const hindiScript: InterviewMessage[] = [
  { role: "ai", text: "नमस्ते! मैं आपकी स्किल वॉलेट बनाने में मदद करने के लिए हूँ। कोई फॉर्म नहीं, कोई जटिल भाषा नहीं — बस एक दोस्ताना बातचीत। तैयार हैं?" },
  { role: "user", text: "हाँ, मैं तैयार हूँ।" },
  { role: "ai", text: "बहुत बढ़िया! आसान शुरुआत करते हैं — आपका नाम क्या है, और आप किस तरह का काम करते हैं?" },
  { role: "user", text: "मेरा नाम रमेश है। मैं इलेक्ट्रीशियन हूँ और जयपुर में काम करता हूँ।" },
  { role: "ai", text: "रमेश जी, नमस्ते! आप कितने सालों से इलेक्ट्रिकल का काम कर रहे हैं?" },
  { role: "user", text: "लगभग 12 साल हो गए। शुरू में हेल्पर था, अब अपनी छोटी टीम है।" },
  { role: "ai", text: "वाह! 12 साल का अनुभव बहुत बड़ी बात है। आप ज़्यादातर किस तरह के काम लेते हैं — घर, दुकानें, फैक्ट्रियाँ?" },
  { role: "user", text: "ज़्यादातर घरों का — वायरिंग, पंखा लगाना, MCB पैनल। कभी-कभी दुकानों का भी करता हूँ।" },
  { role: "ai", text: "समझ गया। क्या आपने इन्वर्टर या सोलर का काम भी किया है?" },
  { role: "user", text: "हाँ, इन्वर्टर इंस्टॉल करता हूँ। सोलर थोड़ा कम, लेकिन 3-4 घरों में बेसिक पैनल लगाए हैं।" },
  { role: "ai", text: "बहुत अच्छा। एक आख़िरी बात — ग्राहक आपको दोबारा क्यों बुलाते हैं?" },
  { role: "user", text: "मैं समय पर आता हूँ, साफ़ काम करता हूँ, और 6 महीने की वारंटी देता हूँ।" },
  { role: "ai", text: "बहुत सुंदर। मेरे पास सब कुछ है। अब आपकी स्किल वॉलेट बनाते हैं ✨" },
];

const hinglishProfile: GeneratedProfile = {
  name: "Ramesh Kumar",
  trade: "Master Electrician",
  location: "Jaipur, Rajasthan",
  yearsExperience: 12,
  headline: "Residential electrician with 12 years across wiring, panels & inverters",
  bio: "Reliable electrician serving Jaipur homes and shops since 2013. Known for punctual service, clean workmanship, and a 6-month service warranty.",
  skills: [
    { name: "House Wiring", level: "Expert", years: 12 },
    { name: "MCB Panel Installation", level: "Expert", years: 10 },
    { name: "Fan & Light Fitting", level: "Expert", years: 12 },
    { name: "Inverter Setup", level: "Intermediate", years: 6 },
    { name: "Solar Panel Basics", level: "Beginner", years: 2 },
    { name: "Shop Wiring", level: "Intermediate", years: 5 },
  ],
  languages: ["Hindi", "English (basic)", "Marwari"],
  specialities: ["Same-day service", "6-month warranty", "Team of 3"],
  pastWork: [
    { title: "Residential Wiring", description: "Complete electrical setup for 40+ homes in Jaipur" },
    { title: "Inverter Installations", description: "Installed inverter + battery systems in 60+ households" },
    { title: "Shop & Showroom Work", description: "Wiring and panel work for local shops in Malviya Nagar" },
  ],
};

const englishProfile: GeneratedProfile = {
  ...hinglishProfile,
  // identical structure, English-only copy
};

const hindiProfile: GeneratedProfile = {
  name: "रमेश कुमार",
  trade: "मास्टर इलेक्ट्रीशियन",
  location: "जयपुर, राजस्थान",
  yearsExperience: 12,
  headline: "वायरिंग, पैनल और इन्वर्टर में 12 साल के अनुभव वाले रेज़िडेंशियल इलेक्ट्रीशियन",
  bio: "2013 से जयपुर के घरों और दुकानों की सेवा करने वाले भरोसेमंद इलेक्ट्रीशियन। समय पर सेवा, साफ़-सुथरे काम और 6 महीने की सर्विस वारंटी के लिए जाने जाते हैं।",
  skills: [
    { name: "घर की वायरिंग", level: "Expert", years: 12 },
    { name: "MCB पैनल इंस्टॉलेशन", level: "Expert", years: 10 },
    { name: "पंखा और लाइट फिटिंग", level: "Expert", years: 12 },
    { name: "इन्वर्टर सेटअप", level: "Intermediate", years: 6 },
    { name: "सोलर पैनल बेसिक्स", level: "Beginner", years: 2 },
    { name: "दुकान की वायरिंग", level: "Intermediate", years: 5 },
  ],
  languages: ["हिंदी", "अंग्रेज़ी (बेसिक)", "मारवाड़ी"],
  specialities: ["उसी दिन सेवा", "6 महीने की वारंटी", "3 लोगों की टीम"],
  pastWork: [
    { title: "रेज़िडेंशियल वायरिंग", description: "जयपुर के 40+ घरों में पूरी इलेक्ट्रिकल सेटअप" },
    { title: "इन्वर्टर इंस्टॉलेशन", description: "60+ घरों में इन्वर्टर और बैटरी सिस्टम लगाए" },
    { title: "दुकान और शोरूम का काम", description: "मालवीय नगर की लोकल दुकानों में वायरिंग और पैनल का काम" },
  ],
};

const extractionHighlights = {
  en: {
    3: "Trade: Electrician",
    5: "Experience: 12 years",
    7: "Specialty: Wiring, MCB panels",
    9: "Inverter & solar work",
    11: "Value: 6-month warranty",
  },
  hi: {
    3: "पेशा: इलेक्ट्रीशियन",
    5: "अनुभव: 12 साल",
    7: "विशेषज्ञता: वायरिंग, MCB पैनल",
    9: "इन्वर्टर और सोलर का काम",
    11: "ख़ासियत: 6 महीने की वारंटी",
  },
  hinglish: {
    3: "Trade: Electrician",
    5: "Experience: 12 years",
    7: "Specialty: Wiring, MCB panels",
    9: "Inverter & solar work",
    11: "Value: 6-month warranty",
  },
} as const;

export interface LocalizedDemo {
  script: InterviewMessage[];
  profile: GeneratedProfile;
  trustScore: number;
  highlights: Record<number, string>;
}

export function getDemoData(lang: Language | null): LocalizedDemo {
  const key: Language = lang ?? "hinglish";
  if (key === "en") {
    return { script: englishScript, profile: englishProfile, trustScore: 82, highlights: { ...extractionHighlights.en } };
  }
  if (key === "hi") {
    return { script: hindiScript, profile: hindiProfile, trustScore: 82, highlights: { ...extractionHighlights.hi } };
  }
  return { script: hinglishScript, profile: hinglishProfile, trustScore: 82, highlights: { ...extractionHighlights.hinglish } };
}

// Back-compat exports (used by wallet.tsx as hydration fallback).
export const demoInterviewScript = hinglishScript;
export const demoProfile = hinglishProfile;
export const demoTrustScore = 82;