import React from 'react';
import { FiClock, FiShield, FiTarget } from 'react-icons/fi';


const Card_sec_1 = ({data,index}) => {
    const {value,title,description}=data;
    console.log(value,title,description);
    const rendericon=()=>{
        if(index===0){
            return <FiTarget color="green" size={30} />;
        }
        else if(index===1){
               return <FiClock color="green" size={30} />;
        }
        else if(index===2){
            return <FiShield color="green" size={30} />;
    }
    }
    return (
 <div className="w-96 shadow-lg text-left rounded-2xl  p-6 mx-auto hover:bg-green-100 hover:scale-110 duration-300 transition-all">
      <div className="flex flex-col   justify-center space-y-5 gap-3  ">

        {/* ICON TOP */}
<div className="w-fit p-3 rounded-2xl bg-[#19bf82]/10">
  {rendericon()}
</div>

        {/* VALUE */}
        <h1 className="text-3xl font-bold text-[#19bf82]">
          {value}
        </h1>

        {/* TITLE */}
        <h2 className="text-xl font-semibold">
          {title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-600">
          {description}
        </p>

      </div>
    </div>
    );
};

export default Card_sec_1;