
import Header from "./Components/Home/Header/Header";
import Foot from "./Components/Home/Footer/Foot";
import Card_sec_1 from "./Components/Home/Main/Card_sec_1";
import Card_sec_2 from "./Components/Home/Main/Card_sec_2";
import Card_sec_3 from "./Components/Home/Main/Card_sec_3";

// data
import { data } from "../lib/loaddata";
import { data_2 } from "../lib/loaddata";
import { data_3 } from "../lib/loaddata";







export default async function Home() {
  const loadData=await data();
  const loadData_2=await data_2();
  const loadData_3=await data_3();
  console.log(loadData)
  return (
    <div>
      <header>
      <Header></Header>
</header>
<main className=" mx-auto px-6">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 my-10">
     {loadData.map((data,ind)=><Card_sec_1 key={ind} data={data} index={ind}></Card_sec_1>)}
  </div>

<div className="mt-20 mb-12 text-center">
    <h1 className="font-bold text-5xl text-[#0F172A] mb-4">How AI Diagnosis Works</h1>
    <p className="text-xl text-gray-500 font-medium">
      Three simple steps to get your health insights
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 my-10 gap-10">
     {loadData_2.map((data,ind)=><Card_sec_2 key={ind} data={data} index={ind}></Card_sec_2>)}
  </div>


<div className="mt-20 mb-12 text-center bg-white">
    <h1 className="font-bold text-5xl text-[#0F172A] mb-4">Supported Diagnostics</h1>
    <p className="text-xl text-gray-500 font-medium">
      Comprehensive AI-powered analysis across multiple specialties
    </p>
  </div>
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-10 gap-10">
     {loadData_3.map((data,ind)=><Card_sec_3 key={ind} data={data} index={ind}></Card_sec_3>)}
  </div>

</main>
      <Foot></Foot>

     
    </div>
  );
}
