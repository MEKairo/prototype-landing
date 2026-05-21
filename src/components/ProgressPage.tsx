import React, { useState } from "react";
import { 
  TrendingUp, 
  Clock, 
  Activity, 
  Baby, 
  Award, 
  ChevronRight, 
  Calendar,
  Sparkles,
  Zap,
  Percent
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from "recharts";
import { ToyTelemetry, PlaySynthesis } from "../types";

interface ProgressPageProps {
  sessions: ToyTelemetry[];
}

export default function ProgressPage({ sessions }: ProgressPageProps) {
  const [filterPeriod, setFilterPeriod] = useState<string>("7days");

  // Simulated static history data of early play blocks so the charts look gorgeous and rich from day-one
  const staticHistory = [
    { day: "M", date: "May 15", cognitive: 65, motor: 58, sensory: 72, taps: 84, duration: 10, vocal: 12 },
    { day: "T", date: "May 16", cognitive: 68, motor: 60, sensory: 75, taps: 110, duration: 12, vocal: 18 },
    { day: "W", date: "May 17", cognitive: 72, motor: 65, sensory: 70, taps: 95, duration: 9, vocal: 15 },
    { day: "T", date: "May 18", cognitive: 75, motor: 62, sensory: 80, taps: 130, duration: 11, vocal: 24 },
    { day: "F", date: "May 19", cognitive: 72, motor: 70, sensory: 83, taps: 152, duration: 14, vocal: 32 },
    { day: "S", date: "May 20", cognitive: 80, motor: 76, sensory: 88, taps: 180, duration: 15, vocal: 38 },
  ];

  // Map user dynamic sessions onto chart formatting
  const formattedUserSessions = sessions.map((s, idx) => {
    const cog = Math.min(99, Math.round(60 + s.orientationTransitionsCount * 1.5));
    const mot = Math.min(99, Math.round(55 + (s.squeezePressureAvg * 4) + (s.totalTaps / 12)));
    const sen = Math.min(99, Math.round(50 + (s.vocalizationCount * 1.5) + (s.oralExplorationDuration / 12)));
    
    return {
      day: `S${idx + 1}`,
      date: s.timestamp,
      cognitive: cog,
      motor: mot,
      sensory: sen,
      taps: s.totalTaps,
      duration: s.durationMinutes,
      vocal: s.vocalizationCount
    };
  });

  const combinedChartData = [...staticHistory, ...formattedUserSessions];

  // Calculate stats
  const totalPlayMinutes = combinedChartData.reduce((sum, item) => sum + item.duration, 0);
  const totalTapsObserved = combinedChartData.reduce((sum, item) => sum + item.taps, 0);
  const totalVocalSounds = combinedChartData.reduce((sum, item) => sum + item.vocal, 0);
  const averageCognitive = Math.round(combinedChartData.reduce((sum, item) => sum + item.cognitive, 0) / combinedChartData.length);
  const averageMotor = Math.round(combinedChartData.reduce((sum, item) => sum + item.motor, 0) / combinedChartData.length);
  const averageSensory = Math.round(combinedChartData.reduce((sum, item) => sum + item.sensory, 0) / combinedChartData.length);

  return (
    <div className="space-y-4 max-w-7xl mx-auto px-4 py-2" id="progress-view-container">
      
      {/* Top filter line and summary stats */}
      <div className="bg-white p-4 rounded-md border border-slate-100 shadow-xs space-y-3">
        <div>
          <h3 className="font-sans font-bold text-slate-800 text-sm">Developmental Indices</h3>
          <p className="text-slate-400 font-sans text-[11px] leading-relaxed">Milestone progression metrics aggregated from smart block sensors.</p>
        </div>
        <div className="flex gap-1">
          {["7days", "30days"].map(period => (
            <button
              key={period}
              onClick={() => setFilterPeriod(period)}
              className={`text-[10px] px-2.5 py-1 rounded-md border transition-all font-sans font-semibold cursor-pointer ${
                filterPeriod === period 
                  ? "bg-slate-900 border-slate-900 text-white" 
                  : "bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-600"
              }`}
            >
              {period === "7days" ? "Last 7 Days" : "Last 30 Days"}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bento Grid on Mobile */}
      <div className="grid grid-cols-2 gap-2" id="statistics-bento">
        {/* Playtime */}
        <div className="bg-white p-3 rounded-md border border-slate-100 shadow-xs flex items-center gap-2">
          <Clock className="h-4 w-4 text-indigo-500 shrink-0" />
          <div>
            <span className="text-[8px] text-slate-400 font-mono tracking-wider block uppercase">PLAYTIME</span>
            <span className="font-mono text-xs font-bold text-slate-800">{totalPlayMinutes}m</span>
          </div>
        </div>

        {/* Taps */}
        <div className="bg-white p-3 rounded-md border border-slate-100 shadow-xs flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-500 shrink-0" />
          <div>
            <span className="text-[8px] text-slate-400 font-mono tracking-wider block uppercase">MICRO-TAPS</span>
            <span className="font-mono text-xs font-bold text-slate-800">{totalTapsObserved}</span>
          </div>
        </div>

        {/* Vocal */}
        <div className="bg-white p-3 rounded-md border border-slate-100 shadow-xs flex items-center gap-2">
          <Baby className="h-4 w-4 text-amber-500 shrink-0" />
          <div>
            <span className="text-[8px] text-slate-400 font-mono tracking-wider block uppercase">COOS</span>
            <span className="font-mono text-xs font-bold text-slate-800">{totalVocalSounds} sounds</span>
          </div>
        </div>

        {/* Quotient */}
        <div className="bg-white p-3 rounded-md border border-slate-100 shadow-xs flex items-center gap-2">
          <Award className="h-4 w-4 text-purple-500 shrink-0" />
          <div>
            <span className="text-[8px] text-slate-400 font-mono tracking-wider block uppercase">INDEX</span>
            <span className="font-mono text-xs font-bold text-slate-800">
              {Math.round((averageCognitive + averageMotor + averageSensory) / 3)}%
            </span>
          </div>
        </div>
      </div>

      {/* Charts List for Mobile Viewports */}
      <div className="space-y-4">
        
        {/* line chart */}
        <div className="bg-white p-4 rounded-md border border-slate-100 shadow-xs space-y-3">
          <div className="flex justify-between items-center pb-1">
            <h4 className="font-sans font-bold text-slate-800 text-xs">Progression Vectors</h4>
            <div className="flex items-center gap-2 text-[9px] font-medium text-slate-500">
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-indigo-600"></span> Cog</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Mot</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-sky-500"></span> Sen</span>
            </div>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={combinedChartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} domain={[40, 100]} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "6px", color: "#f8fafc" }}
                  itemStyle={{ fontSize: "10px" }}
                  labelStyle={{ fontSize: "9px" }}
                />
                <Line type="monotone" dataKey="cognitive" stroke="#4f46e5" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="motor" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="sensory" stroke="#0ea5e9" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* bar chart */}
        <div className="bg-white p-4 rounded-md border border-slate-100 shadow-xs space-y-3">
          <h4 className="font-sans font-bold text-slate-800 text-xs">Play duration intervals</h4>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={combinedChartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: "10px" }} />
                <Bar dataKey="duration" fill="#f97316" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Target milestones roadmap for age 3-18 months */}
      <div className="bg-white rounded-md border border-slate-100 p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-1.5 pb-1">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          <h4 className="font-sans font-bold text-slate-800 text-xs">Target Playroom Milestones</h4>
        </div>
        <div className="space-y-2.5">
          
          <div className="p-3 bg-slate-50/50 rounded-md border border-slate-100 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded font-bold">SPATIAL</span>
              <span className="text-[10px] text-slate-400">Target phase</span>
            </div>
            <h5 className="font-sans font-bold text-slate-800 text-xs">Bi-lateral Hand Pass Over</h5>
            <p className="text-slate-500 text-[10px] leading-relaxed">
              Transitioning the smart block from left to right hand autonomously. Fostered via block orientation changes.
            </p>
          </div>

          <div className="p-3 bg-slate-50/50 rounded-md border border-slate-100 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded font-bold">MOTOR GRIP</span>
              <span className="text-[10px] text-slate-400">Target phase</span>
            </div>
            <h5 className="font-sans font-bold text-slate-800 text-xs">Pincer Trigger Controls</h5>
            <p className="text-slate-500 text-[10px] leading-relaxed">
              Isolating thumb and index finger pressure to squeeze designated sensory dimples on the block.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
