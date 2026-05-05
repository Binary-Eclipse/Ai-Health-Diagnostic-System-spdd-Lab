import React from 'react';


const Cards = ({ data }) => {
    return (
        <div className='  md:grid flex flex-col-reverse md:grid-cols-2 gap-x-10 rounded-2xl p-5 shadow-md bg-white hover:shadow-lg transition'>


       <div className='space-y-2'>
             <h1 className='text-xl font-semibold text-gray-700'>
                {data.title}
            </h1>

  <p className='text-3xl font-bold text-black'>
                {data.value}
            </p>
 <p className='text-lg text-green-500'>
                {data.change}
            </p>
       </div>

<div className='max-w-20 max-h-20 rounded-2xl flex items-center justify-center bg-[#def3f2] mb-2'>
    <img src={data.icon} alt="" className='w-10 h-10 '/>
</div>
            


          

           

        </div>
    );
};

export default Cards;