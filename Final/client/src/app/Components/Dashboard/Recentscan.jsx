"use client";

import React, { useState } from "react";
import { Calendar, FileText, ChevronRight, Activity } from "lucide-react";

const Recentscan = ({ loadData_2 = [] }) => {
  const [expanded, setExpand] = useState(false);

  // Logic to toggle between 3 items and the full list
  const datashow = expanded ? loadData_2 : loadData_2.slice(0, 3);

  return (
    <div className="rounded-lg bg-white shadow-xl shadow-slate-200/50 my-10  border border-slate-100 w-full">
      {/* HEADER section */}
      <div className="flex flex-col md:flex-row text-center md:text-left justify-between  items-center mb-8 px-5">
        <div>
          <h1 className="font-bold text-2xl text-slate-800">Recent Scans</h1>
          <p className="text-slate-400 text-sm font-medium">History of your latest diagnostics</p>
        </div>

       <button
  onClick={() => setExpand(!expanded)}
  className="group flex items-center gap-1.5 sm:gap-2 bg-slate-50 hover:bg-[#19bf82] hover:text-white text-[#19bf82] font-bold rounded-xl px-3 py-2 sm:px-5 sm:py-2.5 transition-all duration-300"
>
  <span className="text-[10px] sm:text-sm uppercase tracking-wide">
    {expanded ? "Show Less" : "View All"}
  </span>
  <ChevronRight 
    size={14} 
    className={`transition-transform duration-300 sm:w-[18px] sm:h-[18px] ${expanded ? 'rotate-90' : ''}`} 
  />
</button>
      </div>

      {/* --- MOBILE DESIGN --- */}
      <div className="md:hidden space-y-4">
        {datashow.map((R_data, index) => (
          <div 
            key={index} 
            className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm active:scale-[0.98] transition-transform"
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
    </div>
  );
};

export default Recentscan;