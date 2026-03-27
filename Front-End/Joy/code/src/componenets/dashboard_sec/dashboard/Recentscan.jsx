import { Calendar, Download, FileText } from 'lucide-react';
import React, { use, useState } from 'react';

const Recentscan = ({ recentscan }) => {
  const recentscan_data = use(recentscan); // assuming this is a React Server Component / use() hook
  const [expanded, setExpand] = useState(false);

  const datashow = expanded ? recentscan_data : recentscan_data.slice(0, 3);

  return (
    <div className="rounded-2xl bg-white shadow-lg my-10 p-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-bold text-xl sm:text-2xl">Recent Scans</h1>
        <button
          onClick={() => setExpand(!expanded)}
          className="btn btn-outline btn-success rounded-xl px-4 py-2 text-sm sm:text-base"
        >
          {expanded ? 'Show Less' : 'View All'}
        </button>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="flex items-center text-gray-500 font-semibold border-b pb-3 text-sm px-4">
            <div className="w-1/5 shrink-0">Type</div>
            <div className="w-1/5 shrink-0">Date</div>
            <div className="w-1/5 shrink-0">Diagnosis</div>
            <div className="w-1/5 shrink-0">Confidence</div>
            <div className="w-1/5 shrink-0">Status</div>
            {expanded && (
              <>
                <div className="w-1/5 shrink-0">Action</div>
                <div className="w-1/5 shrink-0">Download</div>
              </>
            )}
          </div>

          {/* Rows */}
          <div className="mt-4 space-y-3 px-4">
            {datashow.map((R_data, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-50 p-4 rounded-xl hover:shadow-md transition"
              >
                <div className="flex items-center gap-2 w-1/5 shrink-0 font-medium">
                  <FileText className="text-green-500" size={18} />
                  {R_data.type}
                </div>

                <div className="flex items-center gap-2 w-1/5 shrink-0 text-gray-600">
                  <Calendar size={16} />
                  {R_data.date}
                </div>

                <div className="w-1/5 shrink-0">{R_data.diagnosis}</div>

                <div className="w-1/5 shrink-0 flex items-center gap-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${R_data.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm">{R_data.confidence}%</span>
                </div>

                <div className="w-1/5 shrink-0">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                    {R_data.status}
                  </span>
                </div>

                {expanded && (
                  <>
                    <div className="w-1/5 shrink-0">
                      <button className="text-green-600 hover:bg-green-50 px-3 py-1.5 rounded-xl font-medium">
                        {R_data.actions || 'View Details'}
                      </button>
                    </div>

                    <div className="w-1/5 shrink-0">
                      <button className="text-green-600 hover:bg-green-50 p-2 rounded-xl">
                        <Download size={18} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

  
      <div className="md:hidden space-y-4">
        {datashow.map((R_data, index) => (
          <div
            key={index}
            className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2 font-medium">
                <FileText className="text-green-500" size={18} />
                <span>{R_data.type}</span>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                {R_data.status}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{R_data.date}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Diagnosis:</span>
                <span className="font-medium">{R_data.diagnosis}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500">Confidence:</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${R_data.confidence}%` }}
                    />
                  </div>
                  <span className="font-medium">{R_data.confidence}%</span>
                </div>
              </div>
            </div>

            {expanded && (
              <div className="flex gap-3 mt-4 pt-3 border-t border-gray-200">
                <button className="flex-1 bg-green-50 text-green-700 py-2 rounded-lg font-medium hover:bg-green-100">
                  {R_data.actions || 'View Details'}
                </button>
                <button className="p-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
                  <Download size={18} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recentscan;