import { ArrowRight, Play, Star } from 'lucide-react';

import heroimg from "../../../../assets/hero_img.jpg"
import Image from 'next/image';
import Link from 'next/link';

const Header = () => {




  return (
    <>
      <div className="drawer w-full">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        {/* Navbar */}
        <div className="drawer-content flex flex-col bg-transparent text-black">
          <div className="navbar w-full bg-white/90 backdrop-blur-md shadow-md px-4 sm:px-6 lg:px-10 py-2 fixed top-0 z-50">
            
            {/* Mobile menu button */}
            <div className="flex-none lg:hidden">
              <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost text-black">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 stroke-black"
                  fill="none"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
            </div>

          
            <div className="flex-1 text-2xl font-bold text-black text-center lg:text-left">
              <span className="text-[#14b8a6]">Logo</span> MediScan AI
            </div>

            <div className="hidden lg:flex items-center gap-6">
              <Link href="/#features" className="text-lg hover:text-green-500 cursor-pointer">Features</Link>
              <Link href="/#how-it-works" className="text-lg hover:text-green-500 cursor-pointer">How it works</Link>
              <Link href="/#diagnostics" className="text-lg hover:text-green-500 cursor-pointer">Diagnostics</Link>

             <Link 
  href="Dash" 
  className="btn border-none rounded-2xl bg-[#14b8a6] hover:bg-[#0d9488] text-white font-semibold gap-2 px-6 shadow-lg shadow-teal-200/50 transition-all active:scale-95"
>
  <Play className="w-4 h-4 fill-current" />
  Get Started
</Link>
            </div>
          </div>
        </div>

        <div className="drawer-side">
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>

          <ul className="menu w-72 min-h-full bg-white text-black p-4 space-y-2">
            <span className="text-green-500 text-2xl mb-4 block">Logo</span>
            <li><Link href="/#features" className="hover:bg-gray-100 rounded-lg">Features</Link></li>
            <li><Link href="/#how-it-works" className="hover:bg-gray-100 rounded-lg">How it works</Link></li>
            <li><Link href="/#diagnostics" className="hover:bg-gray-100 rounded-lg">Diagnostics</Link></li>

            <Link href="Dash" className="btn btn-success text-white font-semibold mt-4 gap-2">
              <Play className="w-4 h-4" />
              Get Started
            </Link>
          </ul>
        </div>
      </div>


      <div className="hero bg-gray-100 text-black min-h-full py-16 pt-24">
        <div className="hero-content flex flex-col lg:flex-row-reverse justify-around w-full max-w-none p-0 gap-12 px-4 sm:px-6 lg:px-20 text-center lg:text-left">
          
          <Image
            src={heroimg}
            alt="AI Health"
            className="w-full max-w-[90%] sm:max-w-[70%] lg:max-w-[50%] rounded-2xl shadow-md shadow-green-100 object-cover mx-auto lg:mx-0"
          />

          <div className="max-w-full mt-6 lg:mt-0">
            <p className="inline-flex items-center justify-center lg:justify-start gap-2 px-3 py-1.5 mb-6 text-green-600 bg-green-100 rounded-full font-medium text-lg sm:text-xl mx-auto lg:mx-0">
              <Star className="w-4 h-4" />
              Powered by Advanced AI Technology
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
              AI Powered <span className="text-[#14b8a6]">Health Diagnostic</span> Platform
            </h1>

            <p className="py-6 text-base sm:text-lg text-gray-700">
              Upload medical reports, X-rays, or symptoms and receive instant 
              AI-powered health insights with high accuracy and speed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start justify-center lg:justify-start">
              <Link href="/Dash" className="btn border-none text-white text-lg sm:text-xl rounded-xl bg-[#14b8a6] px-6 py-4 flex items-center gap-2">
                Start Diagnosis <ArrowRight />
              </Link>

              <Link href="/Dash" className="inline-flex items-center gap-2 px-4 py-2 border border-green-300 text-green-800 bg-green-100 rounded-xl cursor-pointer hover:bg-[#e6f7f5] transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
                <span>Upload X-ray</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;