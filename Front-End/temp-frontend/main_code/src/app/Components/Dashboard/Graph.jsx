'use client'
import {
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
  Area,
  ResponsiveContainer
} from 'recharts';
import SimpleBarChart from './Barchart';


const data = [
  { title: "Jan", value: 85 },
  { title: "Feb", value: 82 },
  { title: "Mar", value: 88 },
  { title: "Apr", value: 86 },
  { title: "May", value: 90 },
  { title: "Jun", value: 92 }
];

export default function Graph() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 p-2 sm:p-4">
      
      {/* Area Chart */}
      <div className="p-3 sm:p-5 rounded-2xl bg-gray-50 shadow-md sm:shadow-2xl w-full">
        <h1 className="font-bold text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-5">
          Health History
        </h1>

        <div className="w-full h-[250px] sm:h-[300px] md:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
              
              <defs>
                <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.05}/>
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />
              <XAxis dataKey="title" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#14b8a6"
                strokeWidth={2}
                fill="url(#colorHealth)"
                name="Health History"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="p-3 sm:p-5 rounded-2xl bg-gray-50 shadow-md sm:shadow-2xl w-full">
        <h1 className="font-bold text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-5">
          Risk Prediction Analysis
        </h1>

        <div className="w-full h-[250px] sm:h-[300px] md:h-[350px]">
          <SimpleBarChart />
        </div>
      </div>

    </div>
  );
}