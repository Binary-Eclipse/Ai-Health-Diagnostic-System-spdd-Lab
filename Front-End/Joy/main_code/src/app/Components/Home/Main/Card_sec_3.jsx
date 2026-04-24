import React from 'react';

const Card_sec_3 = () => {
    return (
            
   <div
  className="bg-white border border-green-200 rounded-2xl p-6 min-h-70
             hover:border-green-800 hover:shadow-md 
             transition duration-300 flex flex-col space-y-6 group"
>
  
  {/* Icon */}
  <div
    className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center
               transition duration-300 group-hover:bg-green-300"
  >
    <img src={info.icon} alt="" className="w-6 h-6" />
  </div>

  {/* Text */}
  <div className="space-y-2">
    <h1 className="text-gray-900 font-bold text-xl">
      {info.title}
    </h1>
    <p className="text-gray-500 text-lg font-semibold leading-relaxed">
      {info.description}
    </p>
  </div>

</div>
    );
};

export default Card_sec_3;