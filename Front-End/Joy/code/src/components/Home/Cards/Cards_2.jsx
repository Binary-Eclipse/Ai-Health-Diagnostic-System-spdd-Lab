import React from 'react';

const Cards_2 = ({info_2}) => {
    return (
       
        
      <div className=' bg-white space-y-6 border  rounded-2xl shadow-2xl hover:scale-105 duration-300 hover:shadow-3xl p-5'>
    <div className='bg-green-100 p-5  w-20 h-20 rounded-full'><img src={info_2.icon} alt="" className='md:w-10'/></div>
  <div className='space-y-5'>
    <h1 className='text-black font-bold text-2xl'>{info_2.title}</h1>
    <p className='text-gray-500 font-semibold'>{info_2.description}</p>
  </div>
  </div>

    );
};

export default Cards_2;