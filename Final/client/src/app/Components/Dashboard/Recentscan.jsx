"use client";

import React, { useState } from "react";
import { Calendar, FileText, ChevronRight, Activity } from "lucide-react";

const Recentscan = ({ loadData_2 = [] }) => {
  const [showAllModal, setShowAllModal] = useState(false);
  const [selectedScan, setSelectedScan] = useState(null);

  // Logic to show only 3 items in the main view
  const datashow = loadData_2.slice(0, 3);

  return (
    <div className="rounded-lg bg-white shadow-xl shadow-slate-200/50 my-10  border border-slate-100 w-full">
      {/* HEADER section */}
      <div className="flex flex-col md:flex-row text-center md:text-left justify-between  items-center mb-8 px-5">
        <div>
          <h1 className="font-bold text-2xl text-slate-800">Recent Scans</h1>
          <p className="text-slate-400 text-sm font-medium">History of your latest diagnostics</p>
        </div>

        <button
          onClick={() => setShowAllModal(true)}
          className="group flex items-center gap-1.5 sm:gap-2 bg-slate-50 hover:bg-[#19bf82] hover:text-white text-[#19bf82] font-bold rounded-xl px-3 py-2 sm:px-5 sm:py-2.5 transition-all duration-300 hide-on-print"
        >
          <span className="text-[10px] sm:text-sm uppercase tracking-wide">
            View All
          </span>
          <ChevronRight 
            size={14} 
            className="transition-transform duration-300 sm:w-[18px] sm:h-[18px]" 
          />
        </button>
      </div>

      {/* --- MOBILE DESIGN --- */}
      <div className="md:hidden space-y-4">
        {datashow.map((R_data, index) => (
          <div 
            key={index} 
            onClick={() => setSelectedScan(R_data)}
            className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            {/* Top Row: Type and Status */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-green-50 rounded-xl text-[#19bf82]">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 leading-none">{R_data.type}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1 block">
                    Diagnostic
                  </span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                R_data.status === 'Completed' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {R_data.status}
              </span>
            </div>

            {/* Middle Row: Diagnosis and Confidence */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50 my-2">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">Diagnosis</p>
                <p className="text-sm font-bold text-slate-700 leading-tight">
                  {R_data.diagnosis}
                </p>
              </div>
              <div className="text-right border-l border-slate-50">
                <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">AI Confidence</p>
                <div className="flex items-center justify-end gap-1.5">
                  <Activity size={14} className="text-[#19bf82]" />
                  <p className="text-sm font-black text-[#19bf82]">
                    {R_data.confidence}%
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Row: Date */}
            <div className="flex items-center gap-2 text-slate-400 mt-2">
              <Calendar size={14} />
              <span className="text-xs font-semibold">{R_data.date}</span>
            </div>
          </div>
        ))}
      </div>

      {/* --- DESKTOP DESIGN --- */}
      <div className="hidden md:block overflow-hidden">
        <div className="grid grid-cols-5 px-4 mb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <div className="col-span-1">Scan Type</div>
          <div>Diagnosis</div>
          <div>Date</div>
          <div className="text-center">Confidence</div>
          <div className="text-right">Status</div>
        </div>

        <div className="space-y-3">
          {datashow.map((R_data, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedScan(R_data)}
              className="grid grid-cols-5 items-center p-4 bg-slate-50 hover:bg-slate-100 transition-colors rounded-2xl group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-slate-400 group-hover:text-[#19bf82] transition-colors">
                  <FileText size={18} />
                </div>
                <span className="font-bold text-slate-700">{R_data.type}</span>
              </div>

              <div className="font-semibold text-slate-600">{R_data.diagnosis}</div>
              
              <div className="text-slate-500 text-sm font-medium">{R_data.date}</div>

              <div className="text-center">
                <span className="bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-black text-[#19bf82]">
                  {R_data.confidence}%
                </span>
              </div>

              <div className="text-right">
                <span className={`px-4 py-1.5 rounded-xl text-xs font-bold ${
                  R_data.status === 'Completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {R_data.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* --- ALL SCANS MODAL --- */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 hide-on-print">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-slate-800">All Recent Scans</h2>
              <button 
                onClick={() => setShowAllModal(false)}
                className="text-slate-400 hover:text-red-500 font-bold text-xl"
              >
                &times;
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-3">
              {loadData_2.map((R_data, index) => (
                <div 
                  key={index} 
                  onClick={() => setSelectedScan(R_data)}
                  className="grid grid-cols-1 md:grid-cols-5 items-center gap-4 p-4 border border-slate-200 hover:border-[#19bf82] transition-colors rounded-xl cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-[#19bf82]">
                      <FileText size={18} />
                    </div>
                    <span className="font-bold text-slate-700">{R_data.type}</span>
                  </div>
                  <div className="font-semibold text-slate-600 md:col-span-2">{R_data.diagnosis.substring(0, 60)}...</div>
                  <div className="text-slate-500 text-sm font-medium">{R_data.date}</div>
                  <div className="text-right">
                    <span className={`px-4 py-1.5 rounded-xl text-xs font-bold ${
                      R_data.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {R_data.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- SPECIFIC SCAN DETAILS MODAL --- */}
      {selectedScan && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 hide-on-print">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#0a2540] p-6 text-white flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{selectedScan.type} Report</h2>
                <p className="text-gray-300 mt-1">{selectedScan.date}</p>
              </div>
              <button 
                onClick={() => setSelectedScan(null)}
                className="text-white hover:text-red-400 font-bold text-2xl leading-none"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase mb-1">Triage Level</p>
                  <span className={`px-4 py-1.5 rounded-xl text-sm font-bold ${
                    selectedScan.status === 'Emergency' ? 'bg-red-100 text-red-700' :
                    selectedScan.status === 'Urgent' ? 'bg-amber-100 text-amber-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {selectedScan.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500 font-bold uppercase mb-1">AI Confidence</p>
                  <p className="text-xl font-black text-[#19bf82] flex items-center gap-2 justify-end">
                    <Activity size={20} />
                    {selectedScan.confidence}%
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-500 font-bold uppercase mb-2">Detailed Assessment</p>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedScan.diagnosis}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setSelectedScan(null)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl font-bold transition-colors"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recentscan;