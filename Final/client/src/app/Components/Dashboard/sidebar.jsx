"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import {
  BrainCircuit,
  ClipboardMinus,
  Grid2X2,
  LogOut,
  Menu,
  Stethoscope,
  Upload,
  UserRoundPen,
  X,
  ArrowLeft
} from 'lucide-react';
import Image from 'next/image';
import logo from '../../../assets/logo.png';

const Sidebar = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push('/');
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/Dash', icon: <Grid2X2 size={20} /> },
    { name: 'Upload Scan', path: '/UploadScan', icon: <Upload size={20} /> },
    { name: 'Symptom Scan', path: '/SymptomScan', icon: <Stethoscope size={20} /> },
    { name: 'Medical Reports', path: '/MedicalReport', icon: <ClipboardMinus size={20} /> },
    { name: 'Profile', path: '/Profile', icon: <UserRoundPen size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">

      <input type="checkbox" id="sidebar-toggle" className="hidden peer" />

      {/* --- SIDEBAR --- */}
      <aside className="
        fixed inset-y-0 left-0 z-50 bg-[#0a2540] text-white flex flex-col h-[100dvh]
        transition-all duration-300 ease-in-out
        w-16 peer-checked:w-72 
        lg:w-80 lg:static lg:translate-x-0
      ">
        

        <div className="flex items-center p-4 lg:p-6 h-20">
        
          <label htmlFor="sidebar-toggle" className="lg:hidden cursor-pointer text-gray-400 hover:text-white">
            <div className="peer-checked:hidden">
              <Menu size={24} className="mx-auto" />
            </div>
           
            <div className="hidden">
               
            </div>
          </label>

        
          <div className="hidden lg:flex items-center gap-3">
            <Image src={logo} alt="Logo" width={36} height={36} />
            <h1 className="text-2xl font-bold whitespace-nowrap">
              <Link href="/"><span>MediScan</span><span className="text-green-400">AI</span></Link>
            </h1>
          </div>

     
          <div className="hidden peer-checked:flex lg:hidden items-center gap-3 ml-4">
             <Image src={logo} alt="Logo" width={30} height={30} />
             <span className="font-bold whitespace-nowrap">MediScanAI</span>
          </div>
        </div>

        <hr className="border-gray-700/50 mx-4 mb-4" />

        {/* --- BACK TO HOME BUTTON --- */}
        <div className="px-2 lg:px-4 mb-2">
          <Link
            href="/"
            className="flex items-center gap-4 px-3 py-3 rounded-xl text-gray-400 hover:bg-[#0b344a] hover:text-white transition-all group"
          >
            <ArrowLeft size={20} className="flex-shrink-0" />
            <span className="font-medium whitespace-nowrap lg:block hidden peer-checked:block">
              Back to Home
            </span>
          </Link>
        </div>

        {/* --- NAVIGATION ITEMS --- */}
        <nav className="flex-1 px-2 lg:px-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? "bg-green-600 text-white shadow-lg" 
                    : "text-gray-400 hover:bg-[#0b344a] hover:text-white"
                }`}
              >
                <span className={`flex-shrink-0 ${isActive ? "text-white" : "group-hover:text-white"}`}>
                  {item.icon}
                </span>
                {/* Text hidden on mobile rail, shown on mobile expanded & desktop */}
                <span className="font-medium whitespace-nowrap lg:block hidden peer-checked:block">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-2 lg:p-4 mt-auto">
          <hr className="border-gray-700/50 mb-4" />
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-3 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
          >
            <LogOut size={20} className="flex-shrink-0" />
            <span className="font-medium whitespace-nowrap lg:block hidden peer-checked:block">
              Logout
            </span>
          </button>
        </div>
      </aside>


      <label 
        htmlFor="sidebar-toggle" 
        className="fixed inset-0 bg-black/40 z-40 hidden peer-checked:block lg:hidden transition-opacity"
      />

    
      <div className="flex-1 flex flex-col w-full  h-screen overflow-y-auto">
       
        <main className="p-4 md:p-8 ml-16 lg:ml-0">
          {children}
        </main>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        #sidebar-toggle:checked ~ aside span { display: block !important; }
        #sidebar-toggle:checked ~ aside { width: 288px !important; }
      `}} />
    </div>
  );
};

export default Sidebar;