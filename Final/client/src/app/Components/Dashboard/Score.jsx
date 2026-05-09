"use client";

import { Download } from 'lucide-react';
import React from 'react';

const Score = () => {
    return (
        <div>
               
            <div className='bg-gradient-to-br from-[#0c344b] via-[#13908c] to-[#1fc369]  rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2'>
                <div className='space-y-5 p-5 text-white md:text-left text-center'>
                    <h1 className='font-bold text-3xl'>Your AI Health Score</h1>
                    <p className='font-bold text-5xl'>92/100</p>
                    <p className='font-semibold text-xl'>Your health score is excellent! Keep maintaining your current lifestyle and schedule regular checkups.</p>
                    <button onClick={() => window.print()} className="btn btn-soft text-xl bg-white text-black border-0 rounded-2xl hide-on-print">Get Report <Download></Download></button>
                </div>

<div className='grid grid-cols-2 m-auto gap-5'>
   <div className="bg-white/12 backdrop-blur-sm text-left rounded-xl p-5 border text-white border-white/10 w-full aspect-[3/1] flex flex-col justify-center">
  <div className="text-base opacity-90">Immunity</div>
  <div className="text-4xl font-bold">98%</div>
</div>
   <div className="bg-white/12 backdrop-blur-sm text-left rounded-xl p-5 border text-white border-white/10 w-full aspect-[3/1] flex flex-col justify-center">
  <div className="text-base opacity-90">Immunity</div>
  <div className="text-4xl font-bold">98%</div>
</div>

       <div className="bg-white/12 backdrop-blur-sm text-left rounded-xl p-5 border text-white border-white/10 w-full aspect-[3/1] flex flex-col justify-center">
  <div className="text-base opacity-90">Immunity</div>
  <div className="text-4xl font-bold">98%</div>
</div>
       <div className="bg-white/12 backdrop-blur-sm text-left rounded-xl p-5 border text-white border-white/10 w-full aspect-[3/1] flex flex-col justify-center">
  <div className="text-base opacity-90">Immunity</div>
  <div className="text-4xl font-bold">98%</div>
</div>
</div>
            </div>
       
        </div>
    );
};

export default Score;