"use client";

import React, { useState } from "react";
import {
  CheckCircle, AlertCircle, ChevronDown, Brain,
  Stethoscope, BarChart2, BookOpen, Zap,
  Activity, CheckCircle2, Calendar, Save, ShieldAlert,
  FileText
} from "lucide-react";
import useTriage from "@/lib/useTriage";
import { useDiagnostic } from "@/lib/DiagnosticContext";
import SymptomInput from "@/app/Components/Diagnose/SymptomInput";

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
  "High fever (above 103\u00B0F/39.4\u00B0C)",
  "Difficulty breathing",
  "Chest pain or pressure",
];

function TriageResultCard({ result }) {
  if (!result?.data) return null;
  const { triage_level, assessment, cnn_analysis } = result.data;
  const getTheme = () => {
    switch (triage_level) {
      case 'Emergency': return { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: <ShieldAlert className="w-8 h-8" /> };
      case 'Urgent': return { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', icon: <AlertCircle className="w-8 h-8" /> };
      default: return { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: <CheckCircle2 className="w-8 h-8" /> };
    }
  };
  const theme = getTheme();
  return (
    <div id="results-section" className="flex flex-col gap-6 mt-6">
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4 flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <Activity size={22} className="text-white" />
        </div>
        <div>
          <p className="text-base font-bold text-slate-900">AI Analysis Complete</p>
          <p className="text-sm text-slate-500">Powered by Gemini AI</p>
        </div>
      </div>
      <div className={`p-6 rounded-2xl border-2 ${theme.bg} ${theme.border} space-y-6`}>
        <div className="flex items-center gap-4">
          <span className={theme.color}>{theme.icon}</span>
          <div>
            <h2 className={`text-2xl font-black ${theme.color} uppercase tracking-tight`}>{triage_level}</h2>
            <p className="text-slate-500 text-xs font-semibold">TRIAGE CATEGORY</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 mb-2">AI Assessment &amp; Reasoning</h3>
          <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">{assessment}</p>
        </div>
        {cnn_analysis && (
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold text-slate-700 mb-2">CNN X-ray Findings</h3>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Prediction: <span className="text-slate-800 font-medium">{cnn_analysis.prediction}</span></span>
              <span className="text-slate-500">Confidence: <span className="text-slate-800 font-medium">{(cnn_analysis.confidence * 100).toFixed(1)}%</span></span>
            </div>
            {cnn_analysis.anomalies?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                    {cnn_analysis.anomalies.map(a => <span key={a} className="bg-red-50 text-red-600 text-xs px-2 py-0.5 rounded font-bold uppercase">{a}</span>)}
                </div>
            )}
          </div>
        )}
        {triage_level === 'Emergency' && (
          <div className="bg-red-600 p-4 rounded-xl text-white">
            <h3 className="font-bold flex items-center gap-2 mb-1"><ShieldAlert size={16} /> EMERGENCY PROTOCOL</h3>
            <p className="text-xs opacity-90">Call 999 or go to the nearest hospital immediately.</p>
          </div>
        )}
      </div>
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center flex-shrink-0">
            <AlertCircle size={16} className="text-red-500" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Consult a Healthcare Professional</h3>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          While our AI provides helpful insights, please consult with a qualified healthcare provider for proper diagnosis.
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => alert("Scheduling consultation...")} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm cursor-pointer">
            <Calendar size={15} /> Schedule Doctor Consultation
          </button>
          <button onClick={() => alert("Results saved!")} className="flex items-center gap-2 px-5 py-2.5 border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 text-sm font-semibold rounded-xl transition-colors cursor-pointer">
            <Save size={15} /> Save Results
          </button>
        </div>
      </div>
    </div>
  );
}

const SymptomScan = () => {
  const { diagnosticData, clearUploadData } = useDiagnostic();
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [selectedSymptoms, setSelected] = useState([]);
  const [duration, setDuration] = useState("");
  const [patientConcern, setPatientConcern] = useState("");
  
  const { submitTriage, result, loading, error } = useTriage();

  const toggleSymptom = (s) => setSelected((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const handleAnalyze = async () => {
    if (!age || !gender || (selectedSymptoms.length === 0 && !patientConcern) || !duration) {
      alert("Please fill in all fields and select at least one symptom or describe your concern.");
      return;
    }
    
    let symptomString = `Patient: ${age} years old, ${gender}. Duration: ${duration}. `;
    if (selectedSymptoms.length > 0) {
      symptomString += `Symptoms: ${selectedSymptoms.join(", ")}. `;
    }
    if (patientConcern) {
      symptomString += `Patient Concern: ${patientConcern}. `;
    }
    if (diagnosticData.scanType) {
       symptomString += `Uploaded Scan Type: ${diagnosticData.scanType}. `;
    }

    await submitTriage(symptomString, diagnosticData.file);
    setTimeout(() => { document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" }); }, 300);
  };

  return (
    <div className="min-h-screen">
      <div className="mx-1 px-2 sm:px-6 lg:px-0 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">AI Symptom Checker</h1>
          <p className="text-slate-500 text-base">Describe your symptoms and get AI-powered health insights</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 flex flex-col gap-6">
            
            {/* Uploaded File Indicator (from Context) */}
            {diagnosticData.file && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Uploaded Scan: {diagnosticData.scanType}</p>
                    <p className="text-xs text-slate-500">{diagnosticData.file.name}</p>
                  </div>
                </div>
                <button 
                  onClick={clearUploadData}
                  className="text-xs font-semibold text-red-500 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Remove Scan
                </button>
              </div>
            )}

            {/* Patient Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-5">Patient Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Age</label>
                  <input type="number" min="1" max="120" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Enter your age" className="w-full rounded-xl border border-slate-200 bg-white text-slate-800 text-sm px-4 py-3 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-400" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Gender</label>
                  <div className="relative">
                    <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white text-slate-800 text-sm px-4 py-3 pr-10 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer">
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
            {/* Symptoms */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">Select Your Symptoms</h2>
              <p className="text-sm text-slate-500 mb-5">Click on symptoms you&apos;re experiencing</p>
              <div className="flex flex-wrap gap-2.5">
                {SYMPTOMS.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom);
                  return (<button key={symptom} onClick={() => toggleSymptom(symptom)} className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-150 cursor-pointer ${active ? "bg-emerald-500 border-emerald-500 text-white shadow-sm" : "bg-white border-slate-300 text-slate-700 hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50"}`}>{symptom}</button>);
                })}
              </div>
              {selectedSymptoms.length > 0 && (
                <div className="mt-4 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm text-slate-700"><span className="font-semibold text-emerald-700">Selected symptoms ({selectedSymptoms.length}):</span>{" "}{selectedSymptoms.join(", ")}</p>
                </div>
              )}
            </div>
            {/* Additional Details & Voice/Text Input */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-5">Additional Details</h2>
              <div className="flex flex-col gap-1.5 mb-6">
                <label className="text-sm font-medium text-slate-700">Symptom Duration</label>
                <div className="relative">
                  <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full appearance-none rounded-xl border-2 border-emerald-400 bg-white text-slate-800 text-sm px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer">
                    <option value="">Select duration</option>
                    {DURATIONS.map((d) => (<option key={d} value={d}>{d}</option>))}
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">Patient Concern (Text or Voice)</label>
                <p className="text-xs text-slate-500 mb-2">Describe any other details about your condition in English or Bengali.</p>
                <SymptomInput value={patientConcern} onChange={setPatientConcern} />
              </div>
            </div>

            {/* Analyze Button */}
            <button onClick={handleAnalyze} disabled={loading} className="w-full py-4 rounded-2xl bg-emerald-400 hover:bg-emerald-500 active:scale-[0.99] text-white text-base font-semibold shadow-md shadow-emerald-100 transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (<><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />Analyzing...</>) : "Analyze with AI"}
            </button>
            {error && (<div className="bg-red-50 p-4 rounded-2xl border border-red-200 text-red-700 text-sm mt-4"><p className="font-bold flex items-center gap-2"><AlertCircle size={16} /> Error</p><p>{error}</p></div>)}
            
            {/* Results Section */}
            {result && <TriageResultCard result={result} />}
          </div>
          {/* Right Sidebar */}
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl shadow-md p-6 text-white">
              <div className="flex items-center gap-2 mb-5">
                <Stethoscope size={20} className="text-emerald-100" />
                <h3 className="text-base font-bold">AI Symptom Analysis</h3>
              </div>
              <div className="flex flex-col gap-3">
                {AI_FEATURES.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0"><CheckCircle size={14} className="text-white" /></div>
                    <span className="text-sm text-emerald-50 font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full border-2 border-red-400 flex items-center justify-center flex-shrink-0"><AlertCircle size={16} className="text-red-500" /></div>
                <h3 className="text-base font-bold text-slate-900">Important Note</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">This AI symptom checker is for informational purposes only and should not replace professional medical advice.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">When to See a Doctor</h3>
              <ul className="flex flex-col gap-3">
                {DOCTOR_WARNINGS.map((w) => (<li key={w} className="flex items-start gap-2.5 text-sm text-slate-600"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />{w}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomScan;