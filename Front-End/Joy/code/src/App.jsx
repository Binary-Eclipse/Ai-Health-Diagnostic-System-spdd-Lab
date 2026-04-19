
import './App.css'

import Header from './componenets/Home/Header/Header'
import Card from './componenets/Home/Cards/Card'
import Card_2 from './componenets/Home/Cards/Card_2'
import Card_3 from './componenets/Home/Cards/Card_3'
import Foot from './componenets/Home/Footer/Foot'
import Sidebar from './componenets/sidebar/Sidebar'
import { Suspense, useState } from 'react'


const data=fetch(`${import.meta.env.BASE_URL}home_card_1.json`).then(res=>res.json())
const data_2=fetch(`${import.meta.env.BASE_URL}home_card_2.json`).then(res=>res.json())
const data_3=fetch(`${import.meta.env.BASE_URL}home_card_3.json`).then(res=>res.json())



function App() {
const [getstarted,setGetstart]=useState(false)
const getstart=()=>{
  setGetstart(!getstarted);
  console.log("clicked")
}

  return (
    <>
<div className={`${getstarted?"hidden":"block"}`}>
<Header getstart={getstart}></Header>
{/* card_1 */}
<Suspense fallback={<span className="loading loading-spinner text-success"></span>}>
<Card data={data}></Card>
</Suspense>

{/* card_2 */}

<div className='bg-white'>
<h1 className='text-[2rem] md:text-[3rem] text-black text-center font-bold p-5'>How AI Diagnosis Works</h1>
<p className='text-lg md:text-xl text-black opacity-55 text-center  font-semibold '>Three simple steps to get your health insights</p>

<Suspense fallback={<span className="loading loading-spinner text-success"></span>}>

<Card_2 data_2={data_2}></Card_2>
</Suspense>
</div>
{/* card_3 */}

<div className='bg-white'>
<h1 className='text-[2rem]  md:text-[3rem] text-black text-center font-bold p-5'>Supported Diagnostics</h1>
<p className='text-lg md:text-xl text-black opacity-55 text-center  font-semibold '>Comprehensive AI-powered analysis across multiple specialties

</p>

<Suspense fallback={<span className="loading loading-spinner text-success"></span>}>

<Card_3 data_3={data_3}></Card_3>
</Suspense>
</div>

<Foot></Foot>



</div>
<div className={`${getstarted?"inline-block":"hidden"}`}>
<Sidebar></Sidebar>
</div>
</>
  )
}

export default App
