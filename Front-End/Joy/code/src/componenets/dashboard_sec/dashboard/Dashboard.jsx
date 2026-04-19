import { HeartPulse } from 'lucide-react';
import { use } from 'react';
import Cards from './Cards';
import Graph from './Graph';
import Recentscan from './Recentscan.jsx';
import Score from './Score.jsx';


const recentscan=fetch(`${import.meta.env.BASE_URL}recentscan.json`).then(res=>res.json())
console.log(recentscan)

const Dashboard = ({dashboard_cards}) => {
const dashboard=use(dashboard_cards)
   
    return (
<div className="p-4 md:p-6 text-black flex-1">


  <div className="space-y-4">
    <h1 className="text-2xl md:text-4xl font-bold">
      Dashboard
    </h1>

    <div className="flex flex-col md:flex-row md:items-center md:justify-between ">
      <p className="text-gray-700 font-semibold text-lg md:text-2xl">
        Welcome Back! Here is your health Overview
      </p>

      <button className="btn btn-success text-white rounded-2xl flex items-center gap-2 w-full md:w-auto justify-center">
        <HeartPulse size={18} />
        New Diagnosis
      </button>
    </div>
  </div>

 
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
    {dashboard.map((item, index) => (
      <Cards key={index} data={item} />
    ))}
  </div>
<Graph></Graph>
<Recentscan recentscan={recentscan} ></Recentscan>
<Score></Score>
</div>
      
    );
};

export default Dashboard;