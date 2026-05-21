import React, { useState } from "react";
import { Plus, Check, Calendar, Activity, ClipboardList, Stethoscope, Brain } from "lucide-react";
import { PediatricVisit } from "../types";

interface VisitsPageProps {
  visits: PediatricVisit[];
  onAddVisit: (visit: PediatricVisit) => void;
}

export default function VisitsPage({ visits, onAddVisit }: VisitsPageProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [visitAge, setVisitAge] = useState("6 Months Checkup");
  const [doctorName, setDoctorName] = useState("Dr. Sarah Vance");
  const [heightPercentile, setHeightPercentile] = useState("72nd");
  const [weightPercentile, setWeightPercentile] = useState("65th");
  const [notes, setNotes] = useState("");
  const [newChecklist, setNewChecklist] = useState("");
  const [checklists, setChecklists] = useState<string[]>([
    "Tracks moving objects smoothly",
    "Responds to own name",
    "Tries to sit without support"
  ]);

  const handleAddChecklist = () => {
    if (!newChecklist.trim()) return;
    setChecklists([...checklists, newChecklist.trim()]);
    setNewChecklist("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const added: PediatricVisit = {
      id: `visit_${Date.now()}`,
      visitAge,
      date: new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }),
      doctorName,
      heightPercentile,
      weightPercentile,
      notes: notes || "Typical growth metrics. Squeeze response strong.",
      completedChecklists: checklists,
      upcomingTopics: ["Introduction to soft finger food solids", "Sleep routine progression", "Hand-eye tracking validation"]
    };

    onAddVisit(added);
    setNotes("");
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-2" id="visits-view-container">
      {/* Clinician Overview Banner */}
      <div className="bg-sky-50 shadow-xs border border-sky-100 p-4 rounded-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sky-200 text-sky-800 rounded-md">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-slate-800 text-sm">Pediatric Visit Companion</h4>
            <p className="text-slate-500 text-xs mt-0.5 font-sans">
              Export developmental sensory logs to share with your pediatrician at routine intervals.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-md font-semibold font-sans flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {showAddForm ? "Cancel" : "Add Checkup"}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleFormSubmit} className="bg-white border border-slate-100 p-5 rounded-md space-y-4 shadow-xs">
          <h4 className="text-sm font-semibold text-slate-800 font-sans">Record Pediatric Checkup Log</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1">Checkup Interval</label>
              <select
                value={visitAge}
                onChange={(e) => setVisitAge(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
              >
                <option value="4 Months Checkup">4 Months Checkup</option>
                <option value="6 Months Checkup">6 Months Checkup</option>
                <option value="9 Months Checkup">9 Months Checkup</option>
                <option value="12 Months Checkup">12 Months Checkup</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1">Pediatrician Name</label>
              <input
                type="text"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1">Height Percentile</label>
              <input
                type="text"
                placeholder="e.g., 75th"
                value={heightPercentile}
                onChange={(e) => setHeightPercentile(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 block mb-1">Weight Percentile</label>
              <input
                type="text"
                placeholder="e.g., 68th"
                value={weightPercentile}
                onChange={(e) => setWeightPercentile(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] text-slate-500 block mt-1">Doctor Milestones Checklist Questions</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Can squeeze fingers tightly..."
                value={newChecklist}
                onChange={(e) => setNewChecklist(e.target.value)}
                className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
              />
              <button
                type="button"
                onClick={handleAddChecklist}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-1.5 rounded-md text-xs cursor-pointer font-sans"
              >
                Add Bullet
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {checklists.map((chk, i) => (
                <span key={i} className="text-[10px] bg-indigo-50 border border-indigo-100/60 rounded-md text-indigo-700 px-2 py-0.5 flex items-center gap-1">
                  <Check className="h-3 w-3 inline" /> {chk}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] text-slate-500 block mb-1">Checkup developmental notes</label>
            <textarea
              rows={3}
              placeholder="Dr. noted excellent sensorimotor grip response. Suggested continuing color-cued tracking triggers with the toys."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden font-sans"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs font-semibold transition-all cursor-pointer font-sans"
          >
            Create Visit Entry
          </button>
        </form>
      )}

      {/* Checkup Entries Timeline */}
      <div className="space-y-6" id="pediatric-visits-timeline">
        {visits.map((visit) => (
          <div key={visit.id} className="bg-white border border-slate-100 p-5 rounded-md shadow-xs space-y-4">
            
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-50 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-md">
                  {visit.visitAge}
                </span>
                <h5 className="font-semibold text-slate-800 text-sm mt-1.5 font-sans">{visit.doctorName}</h5>
                <p className="text-slate-400 text-[10px] font-sans flex items-center gap-1.5 mt-0.5">
                  <Calendar className="h-3 w-3" /> {visit.date}
                </p>
              </div>
              <div className="flex gap-4 text-xs">
                <div className="bg-slate-50 p-2 rounded-md text-center min-w-[70px]">
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">HEIGHT</span>
                  <span className="font-semibold text-slate-800 font-mono text-xs">{visit.heightPercentile}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-md text-center min-w-[70px]">
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">WEIGHT</span>
                  <span className="font-semibold text-slate-800 font-mono text-xs">{visit.weightPercentile}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block mb-1">DEVELOPMENT NOTES</span>
                <p className="text-slate-600 text-xs leading-relaxed font-sans">{visit.notes}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-indigo-500 tracking-wider block">COMPLETED CLINICAL CHECKLIST</span>
                  <div className="space-y-1">
                    {visit.completedChecklists.map((chk, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-sans">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 stroke-[2.5]" />
                        <span>{chk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-amber-500 tracking-wider block font-medium">UPCOMING STAGE FOCUS</span>
                  <div className="space-y-1">
                    {visit.upcomingTopics.map((topic, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                        <div className="h-1.5 w-1.5 bg-amber-400 rounded-full shrink-0"></div>
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
