import React, { useState } from "react";
import { 
  Radio, 
  Zap, 
  Play, 
  Sliders, 
  Sparkles, 
  Check, 
  Baby, 
  Brain, 
  Activity, 
  Volume2, 
  ShieldAlert, 
  ChevronRight,
  TrendingUp
} from "lucide-react";
import { ToyTelemetry, PlaySynthesis } from "../types";

interface HomePageProps {
  onAddSession: (session: ToyTelemetry, synthesis: PlaySynthesis) => void;
  latestSession: ToyTelemetry | null;
  latestSynthesis: PlaySynthesis | null;
}

export default function HomePage({ onAddSession, latestSession, latestSynthesis }: HomePageProps) {
  // Simulator State variables
  const [sessionDuration, setSessionDuration] = useState<number>(12);
  const [totalTaps, setTotalTaps] = useState<number>(140);
  const [peakShake, setPeakShake] = useState<number>(3.8);
  const [orientationTransitions, setOrientationTransitions] = useState<number>(20);
  const [squeezePressure, setSqueezePressure] = useState<number>(4.2);
  const [vocalizations, setVocalizations] = useState<number>(30);
  const [oralExploration, setOralExploration] = useState<number>(120);
  const [selectedColors, setSelectedColors] = useState<string[]>(["Yellow", "Orange"]);
  
  // UI States
  const [activePreset, setActivePreset] = useState<string>("curious");
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedRecommendations, setSavedRecommendations] = useState<string[]>([]);

  // Presets mapping real baby playing styles
  const presets = [
    {
      id: "curious",
      name: "Spatial Explorer Style",
      desc: "Careful turning, examining block faces and matching visual colors.",
      icon: Brain,
      data: {
        durationMinutes: 14,
        totalTaps: 65,
        peakShakeIntensity: 1.8,
        orientationTransitionsCount: 26,
        squeezePressureAvg: 2.8,
        vocalizationCount: 18,
        oralExplorationDuration: 80,
        colors: ["Orange", "Blue", "Green"]
      }
    },
    {
      id: "energetic",
      name: "Rattle & Drum Style",
      desc: "Fast shaking rhythms, constant block impacts, and energetic beats.",
      icon: Activity,
      data: {
        durationMinutes: 8,
        totalTaps: 240,
        peakShakeIntensity: 5.6,
        orientationTransitionsCount: 10,
        squeezePressureAvg: 3.5,
        vocalizationCount: 42,
        oralExplorationDuration: 40,
        colors: ["Red", "Magenta"]
      }
    },
    {
      id: "soothing",
      name: "Mouth-Sensing & Cooing",
      desc: "Soft cuddling of the block, exploring texture orally, quiet happy babbling.",
      icon: Baby,
      data: {
        durationMinutes: 15,
        totalTaps: 32,
        peakShakeIntensity: 1.1,
        orientationTransitionsCount: 6,
        squeezePressureAvg: 5.2,
        vocalizationCount: 28,
        oralExplorationDuration: 290,
        colors: ["Soft Blue", "Yellow"]
      }
    }
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setActivePreset(preset.id);
    setSessionDuration(preset.data.durationMinutes);
    setTotalTaps(preset.data.totalTaps);
    setPeakShake(preset.data.peakShakeIntensity);
    setOrientationTransitions(preset.data.orientationTransitionsCount);
    setSqueezePressure(preset.data.squeezePressureAvg);
    setVocalizations(preset.data.vocalizationCount);
    setOralExploration(preset.data.oralExplorationDuration);
    setSelectedColors(preset.data.colors);
  };

  const handleColorToggle = (color: string) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter((c) => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const colorsList = ["Blue", "Yellow", "Orange", "Red", "Green", "Magenta", "Cyan"];

  // Query Backend to Synthesize Play Log
  const triggerTelemetrySynthesis = async () => {
    setIsSynthesizing(true);
    setErrorMsg(null);

    const playData = {
      durationMinutes: sessionDuration,
      totalTaps: totalTaps,
      peakShakeIntensity: parseFloat(peakShake.toFixed(1)),
      orientationTransitionsCount: orientationTransitions,
      squeezePressureAvg: parseFloat(squeezePressure.toFixed(1)),
      vocalizationCount: vocalizations,
      oralExplorationDuration: oralExploration,
      colorMatches: selectedColors
    };

    try {
      const response = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playData),
      });

      if (!response.ok) {
        throw new Error("Telemetry analysis request failed.");
      }

      const rawResult = await response.json();

      const telemetryObject: ToyTelemetry = {
        id: `log_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        durationMinutes: playData.durationMinutes,
        totalTaps: playData.totalTaps,
        peakShakeIntensity: playData.peakShakeIntensity,
        orientationTransitionsCount: playData.orientationTransitionsCount,
        squeezePressureAvg: playData.squeezePressureAvg,
        vocalizationCount: playData.vocalizationCount,
        oralExplorationDuration: playData.oralExplorationDuration,
        colorMatches: playData.colorMatches,
        toySensationProfile: 
          activePreset === "curious" ? "Spatial Explorer Profile" :
          activePreset === "energetic" ? "Rhythmic Power Profile" : "Tactile Mouth Tracker"
      };

      const synthesisObject: PlaySynthesis = {
        summary: rawResult.summary,
        cognitiveRating: rawResult.cognitiveRating,
        motorRating: rawResult.motorRating,
        sensoryRating: rawResult.sensoryRating,
        recommendations: rawResult.recommendations,
        isDemoMode: rawResult.isDemoMode
      };

      onAddSession(telemetryObject, synthesisObject);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Unable to access server-side synthesizer endpoint. Please verify server startup files.");
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleSaveRecommendation = (rec: string) => {
    if (savedRecommendations.includes(rec)) {
      setSavedRecommendations(savedRecommendations.filter(r => r !== rec));
    } else {
      setSavedRecommendations([...savedRecommendations, rec]);
    }
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto px-4" id="home-view-container">
      {/* Toy Connectivity Header */}
      <div className="bg-white rounded-md border border-slate-100 p-4 shadow-xs flex flex-col items-stretch gap-3" id="toy-connection-header">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75 animate-ping top-0 right-0"></span>
            <div className="p-2 bg-emerald-50 rounded-md text-emerald-600">
              <Radio className="h-5 w-5 stroke-[2]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="font-sans font-semibold text-slate-800 text-sm">Smart Block (S-1)</h2>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.2 rounded-md font-medium">ONLINE</span>
            </div>
            <p className="text-[11px] font-sans text-slate-400 font-medium">Telemetry sync is secure and active.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 text-[11px] font-mono text-slate-400 bg-slate-50/70 p-2.5 rounded-md border border-slate-100 text-center">
          <div>BATT: <span className="font-semibold text-emerald-600">89%</span></div>
          <div className="border-l border-r border-slate-200">SIGNAL: <span className="font-semibold text-slate-700">-64 dBm</span></div>
          <div>CYCLES: <span className="font-semibold text-slate-700">14</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        
        {/* Physical Black-Box Sensory Simulator */}
        <div className="space-y-4">
          <div className="bg-white rounded-md border border-slate-100 p-4 shadow-xs space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <Sliders className="h-4.5 w-4.5 text-indigo-500" />
                <h3 className="font-sans font-semibold text-slate-800 text-sm">Block Sandbox Telemetry</h3>
              </div>
              <p className="text-slate-400 font-sans text-[11px] mt-0.5 leading-relaxed">
                Adjust key metrics from the black-box toy below, then tap 'Translate Play Session' to synthesize development markers.
              </p>
            </div>

            {/* Presets Row */}
            <div className="grid grid-cols-3 gap-2">
              {presets.map((preset) => {
                const Icon = preset.icon;
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    id={`preset-${preset.id}`}
                    onClick={() => applyPreset(preset)}
                    className={`text-center p-2 rounded-md border transition-all flex flex-col items-center justify-center cursor-pointer ${
                      isSelected 
                        ? "border-indigo-500 bg-indigo-50/40 text-slate-800 ring-2 ring-indigo-500/10" 
                        : "border-slate-100 hover:border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    <Icon className="h-4 w-4 mb-1 text-slate-700" />
                    <span className="font-sans font-semibold text-[9px] block whitespace-nowrap overflow-hidden text-ellipsis w-full">
                      {preset.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Tuning Parameters Slider Panel */}
            <div className="border-t border-slate-100 pt-3.5 space-y-3">
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md border border-slate-100/60">
                <span className="text-[10px] font-mono text-indigo-600 font-semibold tracking-wide">ACTIVE: {activePreset.toUpperCase()} TELEMETRY</span>
                <span className="text-[10px] text-slate-400 font-sans flex items-center gap-1"><Sparkles className="h-3 w-3" /> Tuning</span>
              </div>

              {/* Slider 1: Play Duration */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans text-slate-500">
                  <span>Session Length</span>
                  <span className="font-mono text-slate-700 font-semibold">{sessionDuration} mins</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  value={sessionDuration}
                  onChange={(e) => {
                    setSessionDuration(Number(e.target.value));
                    setActivePreset("custom");
                  }}
                  className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 2: Squeeze Pressure (Newtons) */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans text-slate-500">
                  <span>Squeeze Grip Power</span>
                  <span className="font-mono text-slate-700 font-semibold">{squeezePressure} N</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.2"
                  value={squeezePressure}
                  onChange={(e) => {
                    setSqueezePressure(Number(e.target.value));
                    setActivePreset("custom");
                  }}
                  className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 3: Orientation transitions */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans text-slate-500">
                  <span>Spatial Face Flips</span>
                  <span className="font-mono text-slate-700 font-semibold">{orientationTransitions} turns</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={orientationTransitions}
                  onChange={(e) => {
                    setOrientationTransitions(Number(e.target.value));
                    setActivePreset("custom");
                  }}
                  className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 4: Oral Exploration Seconds */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans text-slate-500">
                  <span>Oral Texture Exploration</span>
                  <span className="font-mono text-slate-700 font-semibold">{oralExploration} secs</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="400"
                  value={oralExploration}
                  onChange={(e) => {
                    setOralExploration(Number(e.target.value));
                    setActivePreset("custom");
                  }}
                  className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 5: Babbling and vocalizations */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans text-slate-500">
                  <span>Baby sounds/Babbles</span>
                  <span className="font-mono text-slate-700 font-semibold">{vocalizations} hits</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={vocalizations}
                  onChange={(e) => {
                    setVocalizations(Number(e.target.value));
                    setActivePreset("custom");
                  }}
                  className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 6: Taps & Acceleration speed */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-sans text-slate-500">
                    <span>Block Hits</span>
                    <span className="font-mono text-slate-700 font-semibold">{totalTaps}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="400"
                    value={totalTaps}
                    onChange={(e) => {
                      setTotalTaps(Number(e.target.value));
                      setActivePreset("custom");
                    }}
                    className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-sans text-slate-500">
                    <span>Shake G-Speed</span>
                    <span className="font-mono text-slate-700 font-semibold">{peakShake} Gs</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="8.0"
                    step="0.1"
                    value={peakShake}
                    onChange={(e) => {
                      setPeakShake(Number(e.target.value));
                      setActivePreset("custom");
                    }}
                    className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-md appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Colors triggered */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-sans text-slate-500 block font-semibold uppercase">LEDS TRIGGERED</span>
                <div className="flex flex-wrap gap-1">
                  {colorsList.slice(0, 5).map(color => {
                    const active = selectedColors.includes(color);
                    return (
                      <button
                        key={color}
                        onClick={() => handleColorToggle(color)}
                        className={`text-[9px] px-2 py-0.5 rounded-md transition-colors cursor-pointer border ${
                          active 
                            ? "bg-slate-800 text-white border-transparent font-medium" 
                            : "bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-150"
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Analysis Activation Trigger */}
            <button
              onClick={triggerTelemetrySynthesis}
              disabled={isSynthesizing}
              className={`w-full py-3 px-4 rounded-md font-sans font-semibold text-xs transition-all focus:ring-2 focus:ring-indigo-500/10 flex items-center justify-center gap-2 cursor-pointer ${
                isSynthesizing 
                  ? "bg-slate-50 text-slate-400 border border-slate-200 cursor-not-allowed" 
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
            >
              {isSynthesizing ? (
                <>
                  <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-indigo-400 border-t-transparent"></div>
                  <span>Translating Play telemetry...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>Translate Play Session</span>
                </>
              )}
            </button>

            {errorMsg && (
              <div className="p-2.5 bg-red-50 text-red-700 text-[10px] rounded-md flex items-start gap-1.5 border border-red-100">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <p>{errorMsg}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Insights Synthesis Panel */}
        <div className="space-y-4">
          
          {/* Waiting/Initial State */}
          {!latestSynthesis && !isSynthesizing && (
            <div className="bg-slate-50 rounded-md border border-dashed border-slate-200 p-8 text-center flex flex-col items-center justify-center space-y-3">
              <Baby className="h-6 w-6 text-indigo-400 animate-bounce" />
              <div>
                <h4 className="font-sans font-semibold text-slate-700 text-xs">Waiting for Sandbox Play Telemetry</h4>
                <p className="text-slate-400 text-[10.5px] mt-0.5 leading-relaxed">
                  Lori hasn't logged a new block sequence. Click 'Translate Play Session' to compile her movements.
                </p>
              </div>
            </div>
          )}

          {/* Core Insights Panel displayed if a synthesis exists */}
          {latestSynthesis && !isSynthesizing && (
            <div className="space-y-4">
              
              {/* Play Sensation Profile & Sync Banner */}
              <div className="bg-slate-900 text-white rounded-md p-4 relative overflow-hidden flex items-center justify-between">
                <div className="space-y-0.5 z-10">
                  <span className="text-[8px] font-mono uppercase text-indigo-300 font-bold tracking-widest bg-indigo-900/60 px-1.5 py-0.5 rounded-md">LATEST SYNTHESIZED PLAY LOG</span>
                  <h3 className="font-sans font-bold text-white text-xs mt-1">
                    {latestSession?.toySensationProfile || "Active Session"} Summary
                  </h3>
                  <p className="text-[10px] text-slate-300">
                    Duration: {latestSession?.durationMinutes}m • {latestSession?.totalTaps} taps • colors ({latestSession?.colorMatches?.join(", ")})
                  </p>
                </div>
                {latestSynthesis.isDemoMode && (
                  <span className="absolute top-1 right-1 bg-amber-500 text-[8px] font-semibold text-slate-900 px-1.5 py-0.2 rounded-md">
                    Heuristic Formulas
                  </span>
                )}
              </div>

              {/* The Narrative Play Synthesizer (Generative Summary) */}
              <div className="bg-white rounded-md border border-slate-100 p-4 shadow-xs space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Pediatric Play Analysis Summary</span>
                </div>
                <p className="text-slate-600 font-sans text-[11px] leading-relaxed italic border-l-2 border-indigo-500 pl-3 bg-slate-50/55 py-2.5 pr-1 rounded-r-md">
                  "{latestSynthesis.summary}"
                </p>
              </div>

              {/* Progress Gauges Grid */}
              <div className="grid grid-cols-1 gap-2.5" id="developmental-meters">
                
                {/* Cognitive Metric */}
                <div className="bg-white rounded-md border border-slate-100 p-3.5 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-indigo-600 font-sans tracking-wide uppercase">Cognitive Mindset</span>
                    <span className="font-mono text-[10px] font-bold text-slate-700 bg-indigo-50 px-1.5 py-0.2 rounded-md">
                      {latestSynthesis.cognitiveRating.score}%
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-sans font-semibold text-slate-800 text-xs">{latestSynthesis.cognitiveRating.label}</h5>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${latestSynthesis.cognitiveRating.score}%` }}></div>
                    </div>
                  </div>
                  <p className="text-slate-500 text-[10px] leading-relaxed font-sans">{latestSynthesis.cognitiveRating.description}</p>
                </div>

                {/* Motor Skills Metric */}
                <div className="bg-white rounded-md border border-slate-100 p-3.5 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-emerald-600 font-sans tracking-wide uppercase">Tactile motor</span>
                    <span className="font-mono text-[10px] font-bold text-slate-700 bg-emerald-50 px-1.5 py-0.2 rounded-md">
                      {latestSynthesis.motorRating.score}%
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-sans font-semibold text-slate-800 text-xs">{latestSynthesis.motorRating.label}</h5>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${latestSynthesis.motorRating.score}%` }}></div>
                    </div>
                  </div>
                  <p className="text-slate-500 text-[10px] leading-relaxed font-sans">{latestSynthesis.motorRating.description}</p>
                </div>

                {/* Sensory / Speech Metric */}
                <div className="bg-white rounded-md border border-slate-100 p-3.5 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-sky-600 font-sans tracking-wide uppercase">Vocal mimicry</span>
                    <span className="font-mono text-[10px] font-bold text-slate-700 bg-sky-50 px-1.5 py-0.2 rounded-md">
                      {latestSynthesis.sensoryRating.score}%
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-sans font-semibold text-slate-800 text-xs">{latestSynthesis.sensoryRating.label}</h5>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-sky-500 h-full rounded-full" style={{ width: `${latestSynthesis.sensoryRating.score}%` }}></div>
                    </div>
                  </div>
                  <p className="text-slate-500 text-[10px] leading-relaxed font-sans">{latestSynthesis.sensoryRating.description}</p>
                </div>
              </div>

              {/* Actionable Recommendations for Parents */}
              <div className="bg-white rounded-md border border-slate-100 p-4 shadow-xs space-y-3">
                <div className="flex justify-between items-center text-xs font-sans font-semibold text-slate-800 border-b border-slate-50 pb-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                    <h4>Recommended Playroom Actions</h4>
                  </div>
                </div>

                <div className="space-y-2">
                  {latestSynthesis.recommendations.map((recommendation, idx) => {
                    const isSaved = savedRecommendations.includes(recommendation);
                    return (
                      <div 
                        key={idx}
                        onClick={() => handleSaveRecommendation(recommendation)}
                        className={`flex items-start justify-between gap-3 p-3 rounded-md border transition-all cursor-pointer ${
                          isSaved 
                            ? "bg-emerald-50/50 border-emerald-100 text-slate-600" 
                            : "bg-slate-50/50 border-slate-100 hover:border-slate-200 text-slate-500"
                        }`}
                      >
                        <div className="flex gap-2">
                          <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 ${isSaved ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-50 text-indigo-700'}`}>
                            {idx + 1}
                          </span>
                          <p className="text-[10px] leading-normal font-sans pt-0.5">{recommendation}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick sensory chews tips */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 bg-indigo-50/60 border border-indigo-100/50 rounded-md">
                  <h6 className="font-sans font-bold text-indigo-950 text-[10px] uppercase">Vocal cues</h6>
                  <p className="text-[9.5px] text-slate-500 leading-normal mt-1">
                    Sing short vowel sequences matching LED color events of the smart block play sessions.
                  </p>
                </div>
                <div className="p-3 bg-emerald-50/60 border border-emerald-100/50 rounded-md">
                  <h6 className="font-sans font-bold text-emerald-950 text-[10px] uppercase">Chew time</h6>
                  <p className="text-[9.5px] text-slate-500 leading-normal mt-1">
                    Wash block with mild baby safe soap after mouthing sequences are logged.
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
