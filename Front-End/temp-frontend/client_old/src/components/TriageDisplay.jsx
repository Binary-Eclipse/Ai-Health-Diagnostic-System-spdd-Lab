import React from 'react';
import { ShieldAlert, AlertCircle, CheckCircle2, Info } from 'lucide-react';

const TriageDisplay = ({ result, loading, error }) => {
  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-100 min-h-[400px]">
        <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Analyzing Multimodal Data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-red-700">
        <p className="font-bold flex items-center gap-2 mb-2"><AlertCircle /> Error</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-100/50 rounded-2xl border-2 border-dashed border-slate-200 min-h-[400px]">
        <Info className="text-slate-300 mb-2" size={40} />
        <p className="text-slate-400 text-center text-sm">Please provide symptoms and run the diagnostic to see the triage level.</p>
      </div>
    );
  }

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
    <div className={`p-6 rounded-2xl border-2 ${theme.bg} ${theme.border} space-y-6 animate-in fade-in duration-500`}>
      <div className="flex items-center gap-4">
        {theme.icon}
        <div>
          <h2 className={`text-2xl font-black ${theme.color} uppercase tracking-tight`}>{triage_level}</h2>
          <p className="text-slate-500 text-xs font-semibold">TRIAGE CATEGORY</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-slate-700 mb-2">AI Assessment & Reasoning</h3>
        <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">{assessment}</p>
      </div>

      {cnn_analysis && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 mb-2">CNN X-ray Findings</h3>
          <div className="flex justify-between items-center text-sm">
             <span className="text-slate-500">Prediction: <span className="text-slate-800 font-medium">{cnn_analysis.prediction}</span></span>
             <span className="text-slate-500">Confidence: <span className="text-slate-800 font-medium">{(cnn_analysis.confidence * 100).toFixed(1)}%</span></span>
          </div>
          {cnn_analysis.anomalies.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {cnn_analysis.anomalies.map(a => <span key={a} className="bg-red-50 text-red-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">{a}</span>)}
            </div>
          )}
        </div>
      )}

      {triage_level === 'Emergency' && (
        <div className="bg-red-600 p-4 rounded-xl text-white">
          <h3 className="font-bold flex items-center gap-2 mb-1"><ShieldAlert size={16} /> EMERGENCY PROTOCOL</h3>
          <p className="text-xs opacity-90">Call 999 or go to the nearest hospital immediately. Avoid self-medication.</p>
        </div>
      )}
    </div>
  );
};

export default TriageDisplay;
