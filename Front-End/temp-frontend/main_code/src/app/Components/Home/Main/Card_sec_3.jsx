import React from 'react';
import { LuActivity, LuClipboardList, LuMicroscope, LuPill } from "react-icons/lu";

const Card_sec_1 = ({ data, index }) => {
  const { title, description } = data;

  const icons = [
    { component: <LuActivity />, bg: "bg-[#F0FDFA]", color: "text-[#2DD4BF]", activeIcon: "group-hover:text-white", activeBg: "group-hover:bg-[#2DD4BF]" },
    { component: <LuClipboardList />, bg: "bg-[#F0FDF4]", color: "text-[#22C55E]", activeIcon: "group-hover:text-white", activeBg: "group-hover:bg-[#22C55E]" },
    { component: <LuMicroscope />, bg: "bg-[#ECFEFF]", color: "text-[#0891B2]", activeIcon: "group-hover:text-white", activeBg: "group-hover:bg-[#0891B2]" },
    { component: <LuPill />, bg: "bg-[#F0FDF4]", color: "text-[#4ADE80]", activeIcon: "group-hover:text-white", activeBg: "group-hover:bg-[#4ADE80]" }
  ];

  const currentIcon = icons[index] || icons[0];

  return (
    /* Parent 'group' handles the hover state for the whole card */
    <div className="group bg-white border border-[#E5E7EB] rounded-[24px] p-8 min-h-[280px] flex flex-col items-start transition-all duration-300 
                    hover:border-[#10B981] hover:shadow-[0_20px_50px_rgba(16,185,129,0.1)] cursor-pointer">
      
      {/* Icon Container - Changes color and scales on group-hover */}
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-10 transition-all duration-300 
                      ${currentIcon.bg} ${currentIcon.activeBg} group-hover:scale-110 group-hover:shadow-lg`}>
        <span className={`text-2xl transition-colors duration-300 ${currentIcon.color} ${currentIcon.activeIcon}`}>
          {currentIcon.component}
        </span>
      </div>

      {/* Text Section */}
      <div className="flex flex-col space-y-3">
        <h3 className="text-[#0F172A] font-bold text-xl tracking-tight transition-colors duration-300 group-hover:text-[#10B981]">
          {title}
        </h3>
        <p className="text-slate-500 text-[15px] font-medium leading-relaxed">
          {description}
        </p>
      </div>
      
    </div>
  );
};

export default Card_sec_1;