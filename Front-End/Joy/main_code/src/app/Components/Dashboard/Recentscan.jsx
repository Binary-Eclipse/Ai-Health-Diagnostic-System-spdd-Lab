"use client";

import { Calendar, Download, FileText } from "lucide-react";
import { useState } from "react";

const Recentscan = ({ loadData_2 }) => {
  const [expanded, setExpand] = useState(false);

  const datashow = expanded
    ? loadData_2
    : loadData_2.slice(0, 3);

  return (
    <div className="rounded-2xl bg-white shadow-lg my-10 p-5">

      <div className="flex justify-between items-center mb-6">
        <h1 className="font-bold text-xl sm:text-2xl">Recent Scans</h1>

        <button
          onClick={() => setExpand(!expanded)}
          className="btn btn-outline btn-success rounded-xl px-4 py-2 text-sm sm:text-base"
        >
          {expanded ? "Show Less" : "View All"}
        </button>
      </div>

      {/* MOBILE */}
      <div className="md:hidden space-y-4">
        {datashow.map((R_data, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-xl">

            <div className="flex justify-between mb-2">
              <div className="flex items-center gap-2 font-medium">
                <FileText className="text-green-500" size={18} />
                {R_data.type}
              </div>

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                {R_data.status}
              </span>
            </div>

            <p className="text-sm text-gray-600">{R_data.date}</p>
            <p className="font-medium">{R_data.diagnosis}</p>

          </div>
        ))}
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block">
        {datashow.map((R_data, index) => (
          <div key={index} className="flex justify-between p-4 bg-gray-50 mb-3 rounded-xl">

            <div className="flex items-center gap-2">
              <FileText className="text-green-500" size={18} />
              {R_data.type}
            </div>

            <div>{R_data.date}</div>
            <div>{R_data.diagnosis}</div>

            <div>{R_data.confidence}%</div>

            <div>{R_data.status}</div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Recentscan;