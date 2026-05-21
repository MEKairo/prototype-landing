import React, { useState } from "react";
import { 
  Home, 
  TrendingUp, 
  Users, 
  CalendarDays, 
  Heart, 
  Baby, 
  Sparkles, 
  Brain, 
  Activity, 
  Award, 
  Clock, 
  Moon, 
  Cookie, 
  Info,
  Calendar
} from "lucide-react";
import HomePage from "./components/HomePage";
import ProgressPage from "./components/ProgressPage";
import CommunityPage from "./components/CommunityPage";
import VisitsPage from "./components/VisitsPage";
import { ToyTelemetry, PlaySynthesis, CommunityPost, PediatricVisit } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "progress" | "community" | "visits">("home");

  // Profile data for the baby
  const [babyProfile, setBabyProfile] = useState({
    name: "Lori",
    birthDate: "2025-11-09", // Born Nov 9, 2025
    avatarUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=200&h=200", // Soft baby illustration photo link
  });

  // Calculate Baby Age dynamic counter
  const calculateBabyAge = (birthDateString: string) => {
    const birth = new Date(birthDateString);
    const today = new Date();
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      // Approximate days in previous month
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalMonths = (years * 12) + months;
    return {
      months: totalMonths,
      days: days,
      text: `${totalMonths} Months and ${days} Days old`
    };
  };

  const babyAge = calculateBabyAge(babyProfile.birthDate);

  // Initial historic session inputs to populate state beautifully
  const [sessions, setSessions] = useState<ToyTelemetry[]>([
    {
      id: "log_1",
      timestamp: "10:15 AM",
      durationMinutes: 14,
      totalTaps: 65,
      peakShakeIntensity: 1.8,
      orientationTransitionsCount: 26,
      squeezePressureAvg: 2.8,
      vocalizationCount: 18,
      oralExplorationDuration: 80,
      colorMatches: ["Orange", "Blue", "Green"],
      toySensationProfile: "Spatial Explorer Style"
    }
  ]);

  const [syntheses, setSyntheses] = useState<PlaySynthesis[]>([
    {
      summary: "Lori engaged in deep spatial investigation during this 14-minute session. She demonstrated advanced fine-motor curiosity, turning the block 26 times which triggers our spatial development markers.",
      cognitiveRating: {
        score: 84,
        label: "Active Pattern Reasoning",
        description: "Frequent coordinate flips reveal baby is intentionally testing face LED triggers to learn causes."
      },
      motorRating: {
        score: 68,
        label: "Dextrous Grips establishing",
        description: "Averages 2.8N grip holds with frequent thumb-finger light triggers."
      },
      sensoryRating: {
        score: 74,
        label: "Vocal and Texture Syncing",
        description: "Combines short oral tastes with happy coos and babble rhythms."
      },
      recommendations: [
        "Play peek-a-boo by placing a soft swaddle over the smart block to encourage object permanence.",
        "Change tactile holding points by introducing wooden rattles of alternating textures.",
        "Sing soft rhythmic sounds each time the block triggers green or yellow LED lights."
      ]
    }
  ]);

  // Initial community posts
  const [posts, setPosts] = useState<CommunityPost[]>([
    {
      id: "cp_1",
      author: "Marc (Mia's Dad)",
      babyAgeRange: "6 Months",
      avatarColor: "bg-emerald-500",
      title: "Cooing spiked when blue LEDs lit up!",
      content: "Mia was squeezing the play block at around 4.5 Newtons when it turned solid neon blue. She immediately let out three loud babbles! Did anyone else notice sound mimicry linked directly to color events?",
      tags: ["ColorPlay", "CoosRhythms"],
      likes: 12,
      commentsCount: 3,
      timestamp: "2 hours ago"
    },
    {
      id: "cp_2",
      author: "Jess (Tyler's Mom)",
      babyAgeRange: "7 Months",
      avatarColor: "bg-amber-500",
      title: "Average squeeze pressure reached 5.8N!",
      content: "Just updated today's black box metrics. Squeezes are getting much more continuous and stable compared to random hitting. Pediatrician was really happy with his hand strength at our 6m checkup.",
      tags: ["MotorProgression", "GripStrength"],
      likes: 18,
      commentsCount: 5,
      timestamp: "5 hours ago"
    }
  ]);

  // Initial doctor pediatric visits
  const [visits, setVisits] = useState<PediatricVisit[]>([
    {
      id: "pv_1",
      visitAge: "6 Months Checkup",
      date: "May 10, 2026",
      doctorName: "Dr. Clara Mendoza (Valley Pediatrics)",
      heightPercentile: "74th",
      weightPercentile: "68th",
      notes: "Lori is growing beautifully. Checked reflexes and motor reach. Recommended to foster more bi-lateral hand pass-over play and oral exploration using sterilized toys.",
      completedChecklists: [
        "Transfers blocks hand-to-hand",
        "Rolls from front to back easily",
        "Maintains stable sit when propped"
      ],
      upcomingTopics: [
        "Introducing pureed vegetable solids",
        "Safe floor crawling boundaries",
        "Fostering syllable duplication (ma-ma, ba-ba)"
      ]
    }
  ]);

  const latestSession = sessions[0] || null;
  const latestSynthesis = syntheses[0] || null;

  // Handles adding newly simulated sandbox logs
  const handleAddSession = (session: ToyTelemetry, synthesis: PlaySynthesis) => {
    setSessions([session, ...sessions]);
    setSyntheses([synthesis, ...syntheses]);
  };

  const handleAddPost = (post: CommunityPost) => {
    setPosts([post, ...posts]);
  };

  const handleAddVisit = (visit: PediatricVisit) => {
    setVisits([visit, ...visits]);
  };

  // Compute overall totals for daily overview calculations
  const dailyTotalDuration = sessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
  const dailyTotalTaps = sessions.reduce((acc, curr) => acc + curr.totalTaps, 0);
  const dailyTotalVocalIndex = sessions.reduce((acc, curr) => acc + curr.vocalizationCount, 0);
  const averageSqueezeNum = sessions.length > 0 
    ? (sessions.reduce((acc, curr) => acc + curr.squeezePressureAvg, 0) / sessions.length).toFixed(1) 
    : "0.0";

  return (
    <div className="min-h-screen bg-slate-50 py-6 md:py-12 flex flex-col items-center justify-start font-sans" id="mobile-applet-wrapper">
      
      {/* Device frame container simulator for perfect native feel */}
      <div className="w-full max-w-md bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[820px] relative rounded-lg">
        
        {/* Smartphone top bar emulation */}
        <div className="bg-slate-900 text-white px-5 py-2 flex items-center justify-between text-[11px] font-mono z-25 leading-none select-none">
          <span>SENSORY.OS</span>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            <span>BLUETOOTH ACTIVE</span>
            <span>4G LITE</span>
          </div>
        </div>

        {/* Global Baby Profile and Age Counter Header (Stationary inside App viewport) */}
        <div className="bg-indigo-600 p-4 shrink-0 shadow-sm text-white" id="baby-profile-badge">
          <div className="flex items-center gap-3.5">
            <img 
              src={babyProfile.avatarUrl} 
              alt={babyProfile.name} 
              className="h-12 w-12 rounded-md object-cover border-2 border-indigo-400 bg-indigo-100 shrink-0"
              onError={(e) => {
                // Fallback safe vector icon if image fails offline
                (e.target as HTMLElement).setAttribute("style", "display: none;");
              }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-bold text-base tracking-wide">{babyProfile.name}</span>
                <span className="text-[10px] bg-indigo-500/80 text-indigo-100 font-semibold px-1.5 py-0.2 rounded-md">PRE-SCHOOLER LAB</span>
              </div>
              <p className="text-indigo-200 text-xs mt-0.5 font-mono tracking-wide">{babyAge.text}</p>
            </div>
            <div className="p-2 bg-indigo-500/40 rounded-md shrink-0">
              <Baby className="h-5 w-5 text-indigo-100" />
            </div>
          </div>
        </div>

        {/* Dynamic Nav-Tab Title Banner */}
        <div className="bg-slate-50 border-b border-slate-100 px-4 py-2.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            {activeTab === "home" && <><Home className="h-3.5 w-3.5 text-indigo-600" /> <span>Home Playground</span></>}
            {activeTab === "progress" && <><TrendingUp className="h-3.5 w-3.5 text-indigo-600" /> <span>Sensory Index Chart</span></>}
            {activeTab === "community" && <><Users className="h-3.5 w-3.5 text-indigo-600" /> <span>Parent Sandbox Chat</span></>}
            {activeTab === "visits" && <><CalendarDays className="h-3.5 w-3.5 text-indigo-600" /> <span>Checkup Milestones</span></>}
          </div>
          <span className="text-[9px] font-mono text-slate-400 uppercase">TELEMETRY LINK: S-1</span>
        </div>

        {/* SCROLLABLE CONTENT BODY */}
        <div className="flex-1 overflow-y-auto pb-24 bg-slate-50/50" id="scrollable-app-body">
          
          {activeTab === "home" && (
            <div className="space-y-4 pt-3">
              
              {/* Approchable Daily collected summary dashboard */}
              <div className="px-4" id="daily-data-overview">
                <div className="bg-white border border-slate-100 p-4 rounded-md space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-sans font-semibold text-slate-800 text-xs">Today's Collected Overview</h4>
                      <p className="text-[10px] text-slate-400">Physical sensor metrics translated today</p>
                    </div>
                    <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md uppercase font-mono">
                      {sessions.length} Play Entries
                    </span>
                  </div>

                  {/* Multi-Sensor Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    
                    <div className="bg-slate-50/70 p-2.5 rounded-md border border-slate-100 flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-md shrink-0">
                        <Clock className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">PLAYTIME</span>
                        <span className="text-xs font-bold text-slate-800 font-mono">{dailyTotalDuration} <span className="font-sans font-medium text-[9px] text-slate-400">mins</span></span>
                      </div>
                    </div>

                    <div className="bg-slate-50/70 p-2.5 rounded-md border border-slate-100 flex items-center gap-2">
                      <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-md shrink-0">
                        <Activity className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">TAP BEATS</span>
                        <span className="text-xs font-bold text-slate-800 font-mono">{dailyTotalTaps} <span className="font-sans font-medium text-[9px] text-slate-400">hits</span></span>
                      </div>
                    </div>

                    <div className="bg-slate-50/70 p-2.5 rounded-md border border-slate-100 flex items-center gap-2">
                      <div className="p-1.5 bg-amber-100 text-amber-700 rounded-md shrink-0">
                        <Heart className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">AVG PRE-GRIP</span>
                        <span className="text-xs font-bold text-slate-800 font-mono">{averageSqueezeNum} <span className="font-sans font-medium text-[9px] text-slate-400">N</span></span>
                      </div>
                    </div>

                    <div className="bg-slate-50/70 p-2.5 rounded-md border border-slate-100 flex items-center gap-2">
                      <div className="p-1.5 bg-sky-100 text-sky-700 rounded-md shrink-0">
                        <Award className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-400 block uppercase font-mono">COOS RECORDED</span>
                        <span className="text-xs font-bold text-slate-800 font-mono">{dailyTotalVocalIndex} <span className="font-sans font-medium text-[9px] text-slate-400">sounds</span></span>
                      </div>
                    </div>

                  </div>

                  {/* Summary commentary info */}
                  <div className="bg-indigo-50/40 p-2.5 rounded-md border border-indigo-100/50 flex gap-2">
                    <Info className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                    <p className="text-[10.5px] text-indigo-900 leading-relaxed font-sans">
                      <strong>AI Insights Tip:</strong> Lori shows high rotational curiosity during morning sessions. Place her toys slightly further to stimulate physical rolling movements!
                    </p>
                  </div>

                </div>
              </div>

              {/* Modular Home Play Simulator Container */}
              <HomePage 
                onAddSession={handleAddSession} 
                latestSession={latestSession} 
                latestSynthesis={latestSynthesis} 
              />

            </div>
          )}

          {activeTab === "progress" && (
            <ProgressPage sessions={sessions} />
          )}

          {activeTab === "community" && (
            <CommunityPage posts={posts} onAddPost={handleAddPost} />
          )}

          {activeTab === "visits" && (
            <VisitsPage visits={visits} onAddVisit={handleAddVisit} />
          )}

        </div>

        {/* BOTTOM NAVIGATION UTILITY BAR */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 py-2.5 px-4 flex justify-between items-center z-30 select-none">
          
          <button 
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors cursor-pointer ${
              activeTab === "home" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Home className="h-5 w-5 stroke-[2.2]" />
            <span className="text-[10px] font-sans font-semibold mt-1">Playground</span>
          </button>

          <button 
            onClick={() => setActiveTab("progress")}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors cursor-pointer ${
              activeTab === "progress" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <TrendingUp className="h-5 w-5 stroke-[2.2]" />
            <span className="text-[10px] font-sans font-semibold mt-1">Insights</span>
          </button>

          <button 
            onClick={() => setActiveTab("community")}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors cursor-pointer ${
              activeTab === "community" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Users className="h-5 w-5 stroke-[2.2]" />
            <span className="text-[10px] font-sans font-semibold mt-1">Community</span>
          </button>

          <button 
            onClick={() => setActiveTab("visits")}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors cursor-pointer ${
              activeTab === "visits" ? "text-indigo-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <CalendarDays className="h-5 w-5 stroke-[2.2]" />
            <span className="text-[10px] font-sans font-semibold mt-1">Visits</span>
          </button>

        </div>

      </div>

      {/* Helpful developer guidelines context widget */}
      <div className="mt-6 text-center text-xs text-slate-400 select-none max-w-xs font-sans">
        <p>📱 Play Block Sandbox Emulator Mode</p>
        <p className="mt-1">Connects to a server-side Gemini system at <code>/api/synthesize</code></p>
      </div>

    </div>
  );
}
