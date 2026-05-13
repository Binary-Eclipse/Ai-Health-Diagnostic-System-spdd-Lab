"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle, AlertCircle, ChevronDown, Brain,
  Stethoscope, BarChart2, BookOpen, Zap,
  TrendingUp, Activity, Info, CheckCircle2,
  Calendar, Save,
} from "lucide-react";

const SYMPTOMS = [
  "Fever","Headache","Cough","Fatigue","Nausea","Dizziness",
  "Chest Pain","Shortness of Breath","Muscle Ache","Sore Throat",
  "Runny Nose","Loss of Appetite","Abdominal Pain","Joint Pain",
  "Back Pain","Insomnia",
];

const DURATIONS = [
  "Less than 24 hours","1-3 days","4-7 days","1-2 weeks","More than 2 weeks",
];

const AI_FEATURES = [
  { icon: Zap,       label: "Instant AI-powered analysis"  },
  { icon: BarChart2, label: "Ranked disease probabilities" },
  { icon: Brain,     label: "Personalized recommendations" },
  { icon: BookOpen,  label: "Medical reference database"   },
];

const DOCTOR_WARNINGS = [
  "Severe or worsening symptoms",
  "Symptoms lasting more than a week",
  "High fever (above 103°F/39.4°C)",
  "Difficulty breathing",
  "Chest pain or pressure",
];

function RiskBadge({ risk }) {
  const styles = {
    "Low Risk":    "bg-emerald-100 text-emerald-700 border-emerald-200",
    "Medium Risk": "bg-amber-100   text-amber-700   border-amber-200",
    "High Risk":   "bg-red-100     text-red-700     border-red-200",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles[risk] ?? styles["Low Risk"]}`}>
      {risk}
    </span>
  );
}

// ─── Condition Card ──────────────

function ConditionCard({ condition }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp size={22} className="text-emerald-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-1.5">
              <h3 className="text-lg font-bold text-slate-900">{condition.name}</h3>
              <RiskBadge risk={condition.risk} />
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">{condition.description}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Probability Match</span>
            <span className="text-sm font-bold text-slate-900">{condition.probability}%</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${condition.probability}%` }}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 mx-6" />

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={16} className="text-emerald-500" />
            <span className="text-sm font-bold text-slate-800">Matching Symptoms</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {condition.matchingSymptoms.map((s) => (
              <span key={s} className="text-xs font-medium px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Info size={16} className="text-emerald-500" />
            <span className="text-sm font-bold text-slate-800">Recommendations</span>
          </div>
          <ul className="flex flex-col gap-2">
            {condition.recommendations.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const SymptomScan = () => {
  const [age, setAge]                   = useState("");
  const [gender, setGender]             = useState("");
  const [selectedSymptoms, setSelected] = useState([]);
  const [duration, setDuration]         = useState("");
  const [severity, setSeverity]         = useState(5);
  const [results, setResults]           = useState(null);
  const [loading, setLoading]           = useState(false);

  const [analysisData, setAnalysisData] = useState([]);

  useEffect(() => {
    fetch("/db/symptom_analysis.json")
      .then((res) => res.json())
      .then((data) => setAnalysisData(data))
      .catch((err) => console.error("Failed to load analysis data:", err));
  }, []);

  const toggleSymptom = (s) =>
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const handleAnalyze = async () => {
    if (!age || !gender || selectedSymptoms.length === 0 || !duration) {
      alert("Please fill in all fields and select at least one symptom.");
      return;
    }
    setLoading(true);
    setResults(null);

    // Simulate network delay
    // REPLACE with real API call:
    // const data = await fetch("/api/analyze", {
    //   method: "POST",
    //   body: JSON.stringify({ age, gender, selectedSymptoms, duration, severity }),
    // }).then((r) => r.json());
    await new Promise((r) => setTimeout(r, 1500));

    const filtered = analysisData
      .map((c) => ({
        ...c,
        matchingSymptoms: c.matchingSymptoms.filter((s) =>
          selectedSymptoms.includes(s)
        ),
      }))
      .filter((c) => c.matchingSymptoms.length > 0)
      .sort((a, b) => b.probability - a.probability);

    setResults(filtered.length ? filtered : analysisData);
    setLoading(false);

    setTimeout(() => {
      document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const severityPct = ((severity - 1) / 9) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="mx-1 px-2 sm:px-6 lg:px-0 py-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">AI Symptom Checker</h1>
          <p className="text-slate-500 text-base">
            Describe your symptoms and get AI-powered health insights
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2 flex flex-col gap-6">

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-5">Patient Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Age</label>
                  <input
                    type="number" min="1" max="120"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    className="w-full rounded-xl border border-slate-200 bg-white text-slate-800 text-sm
                      px-4 py-3 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100
                      transition-all placeholder:text-slate-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Gender</label>
                  <div className="relative">
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white text-slate-800
                        text-sm px-4 py-3 pr-10 outline-none focus:border-emerald-400 focus:ring-2
                        focus:ring-emerald-100 transition-all cursor-pointer"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer_not">Prefer not to say</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">Select Your Symptoms</h2>
              <p className="text-sm text-slate-500 mb-5">Click on symptoms you&apos;re experiencing</p>

              <div className="flex flex-wrap gap-2.5">
                {SYMPTOMS.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-150 cursor-pointer
                        ${active
                          ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                          : "bg-white border-slate-300 text-slate-700 hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50"
                        }`}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>

              {selectedSymptoms.length > 0 && (
                <div className="mt-4 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-emerald-700">
                      Selected symptoms ({selectedSymptoms.length}):
                    </span>{" "}
                    {selectedSymptoms.join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-5">Additional Details</h2>

              <div className="flex flex-col gap-1.5 mb-6">
                <label className="text-sm font-medium text-slate-700">Symptom Duration</label>
                <div className="relative">
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full appearance-none rounded-xl border-2 border-emerald-400 bg-white text-slate-800
                      text-sm px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer"
                  >
                    <option value="">Select duration</option>
                    {DURATIONS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700">Severity Level</label>
                  <span className="text-sm font-semibold text-slate-800">{severity}/10</span>
                </div>

                <div className="relative w-full">
                  <div className="absolute top-1/2 left-0 w-full h-2 -translate-y-1/2 rounded-full bg-slate-200 pointer-events-none" />
                  <div
                    className="absolute top-1/2 left-0 h-2 -translate-y-1/2 rounded-full bg-slate-800 pointer-events-none"
                    style={{ width: `${severityPct}%` }}
                  />
                  <input
                    type="range" min="1" max="10"
                    value={severity}
                    onChange={(e) => setSeverity(Number(e.target.value))}
                    className="relative w-full h-2 appearance-none bg-transparent cursor-pointer z-10
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:w-5
                      [&::-webkit-slider-thumb]:h-5
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-slate-800
                      [&::-webkit-slider-thumb]:border-2
                      [&::-webkit-slider-thumb]:border-white
                      [&::-webkit-slider-thumb]:shadow-md
                      [&::-moz-range-thumb]:w-5
                      [&::-moz-range-thumb]:h-5
                      [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-slate-800
                      [&::-moz-range-thumb]:border-2
                      [&::-moz-range-thumb]:border-white
                      [&::-moz-range-thumb]:shadow-md"
                  />
                </div>

                <div className="flex justify-between text-xs text-slate-400 font-medium">
                  <span>Mild</span>
                  <span>Moderate</span>
                  <span>Severe</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-emerald-400 hover:bg-emerald-500 active:scale-[0.99]
                text-white text-base font-semibold shadow-md shadow-emerald-100 transition-all duration-200
                cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed
                flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing…
                </>
              ) : "Analyze with AI"}
            </button>

            {results && (
              <div id="results-section" className="flex flex-col gap-6">

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Activity size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900">AI Analysis Complete</p>
                    <p className="text-sm text-slate-500">
                      Based on {selectedSymptoms.length} symptom{selectedSymptoms.length > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  Possible Conditions (Ranked by Probability)
                </h2>

                {results.map((condition) => (
                  <ConditionCard key={condition.id} condition={condition} />
                ))}

                <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center flex-shrink-0">
                      <AlertCircle size={16} className="text-red-500" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      Consult a Healthcare Professional
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    While our AI provides helpful insights, it&apos;s important to consult with a qualified
                    healthcare provider for proper diagnosis and treatment, especially if symptoms persist or worsen.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => alert("Scheduling consultation…")}
                      className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600
                        text-white text-sm font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
                    >
                      <Calendar size={15} /> Schedule Doctor Consultation
                    </button>
                    <button
                      onClick={() => alert("Results saved!")}
                      className="flex items-center gap-2 px-5 py-2.5 border-2 border-emerald-500
                        text-emerald-600 hover:bg-emerald-50 text-sm font-semibold rounded-xl
                        transition-colors cursor-pointer"
                    >
                      <Save size={15} /> Save Results
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">

            <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl shadow-md p-6 text-white">
              <div className="flex items-center gap-2 mb-5">
                <Stethoscope size={20} className="text-emerald-100" />
                <h3 className="text-base font-bold">AI Symptom Analysis</h3>
              </div>
              <div className="flex flex-col gap-3">
                {AI_FEATURES.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={14} className="text-white" />
                    </div>
                    <span className="text-sm text-emerald-50 font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={16} className="text-red-500" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Important Note</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                This AI symptom checker is for informational purposes only and should not replace
                professional medical advice. Please consult a healthcare provider for accurate diagnosis.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">When to See a Doctor</h3>
              <ul className="flex flex-col gap-3">
                {DOCTOR_WARNINGS.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomScan;