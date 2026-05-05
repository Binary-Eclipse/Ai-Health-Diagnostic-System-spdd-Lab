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
  { title: "Cardiovascular", value: 27 },
  { title: "Respiratory", value: 21 },
  { title: "Diabetes", value: 25 },
  { title: "Other", value: 14 }
];

const SimpleBarChart = () => {
  return (
    <div className="w-[300px] h-[250px] md:w-full md:h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="title" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="value"
            barSize={40}
            fill="#14b8a6"
            activeBar={{
              fill: '#def3f2',
              stroke: '#14b8a6'
            }}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

    
    </div>
  );
};

export default SimpleBarChart;