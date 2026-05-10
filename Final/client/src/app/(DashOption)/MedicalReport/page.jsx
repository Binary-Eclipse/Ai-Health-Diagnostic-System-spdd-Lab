"use client";

import React, { useEffect, useState } from 'react';
import { ClipboardList, ShieldAlert, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const TRIAGE_STYLES = {
  Emergency: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: <ShieldAlert size={16} /> },
  Urgent:    { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', icon: <AlertCircle size={16} /> },
  default:   { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: <CheckCircle2 size={16} /> },
};

export default function MedicalReportPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/history')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch history');
        return r.json();
      })
      .then((data) => setHistory(data.history || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-3 mb-8">
        <ClipboardList className="text-emerald-600 w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Medical Reports</h1>
          <p className="text-slate-500 text-sm">Your past AI diagnosis history</p>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && history.length === 0 && (
        <div className="text-center py-20 text-slate-400">
          <ClipboardList size={48} className="mx-auto mb-4 opacity-30" />
          <p>No diagnoses yet. Run your first diagnosis from the Diagnose tab.</p>
        </div>
      )}

      <div className="space-y-4">
        {history.map((record, idx) => {
          const style = TRIAGE_STYLES[record.triage_level] || TRIAGE_STYLES.default;
          return (
            <div key={idx} className={`rounded-2xl border-2 p-5 ${style.bg} ${style.border}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className={style.color}>{style.icon}</span>
                  <span className={`font-bold text-sm uppercase ${style.color}`}>{record.triage_level || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock size={12} />
                  {new Date(record.createdAt).toLocaleString()}
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-700 font-medium">Symptoms:</p>
              <p className="text-sm text-slate-600 mt-1">{record.symptoms}</p>

              {record.assessment && (
                <>
                  <p className="mt-3 text-sm text-slate-700 font-medium">AI Assessment:</p>
                  <p className="text-sm text-slate-600 mt-1 whitespace-pre-wrap line-clamp-4">{record.assessment}</p>
                </>
              )}

              {record.cnn_analysis && (
                <div className="mt-3 flex gap-4 text-xs text-slate-500">
                  <span>X-ray: <span className="font-medium text-slate-700">{record.cnn_analysis.prediction}</span></span>
                  <span>Confidence: <span className="font-medium text-slate-700">{(record.cnn_analysis.confidence * 100).toFixed(1)}%</span></span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}