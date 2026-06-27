import type { GeneratedProfile, InterviewMessage } from "../context/AppContext";

export const demoInterviewScript: InterviewMessage[] = [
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

export const demoProfile: GeneratedProfile = {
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

export const demoTrustScore = 82;