import React from 'react';
import Graph from '../Components/Dashboard/Graph';
import Cards from '../Components/Dashboard/Cards';

import Score from '../Components/Dashboard/Score';
import { HeartPulse } from 'lucide-react';
import { dashboard_data, recent_data} from '../../lib/loaddata';
import Recentscan from '../Components/Dashboard/Recentscan';




const page = async() => {
      const loadData=await dashboard_data();
      const loadData_2=await recent_data();
    return (
        <div>
          <div className=" max-w-full md:p-6 text-black flex-1">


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
    {loadData.map((item, index) => (
      <Cards key={index} data={item} />
    ))}
  </div>
<Graph></Graph>
<Recentscan loadData_2={loadData_2} ></Recentscan>
<Score></Score>
</div>
        </div>
    );
};

export default page;