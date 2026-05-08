'use client'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const data = [
  { title: "Cardio", value: 27 },
  { title: "Resp", value: 21 },
  { title: "Diab", value: 25 },
  { title: "Other", value: 14 }
];

const SimpleBarChart = () => {
  return (
    <div className="w-full max-w-[calc(100vw-40px)] h-[250px] md:h-[400px] mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          
          <XAxis 
            dataKey="title" 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            interval={0}
            angle={-20}
            textAnchor="end"
            height={50}
            axisLine={false}
            tickLine={false}
          />
          
          <YAxis 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            axisLine={false}
            tickLine={false}
          />
          
          <Tooltip 
            cursor={{ fill: '#f8fafc' }} 
            contentStyle={{ 
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
            }}
          />
          
          <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '20px' }} />

          <Bar
            dataKey="value"
          
            maxBarSize={80}
            fill="#14b8a6"
            activeBar={{
              fill: '#0f766e',
            }}
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimpleBarChart;