"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BrainCircuit, 
  ClipboardMinus, 
  Grid2X2, 
  LogOut, 
  Menu, 
  Stethoscope, 
  Upload, 
  UserRoundPen,
  X 
} from 'lucide-react';
import Image from 'next/image';
import logo from '../../../assets/logo.png';

const Sidebar = ({ children }) => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/Dash', icon: <Grid2X2 size={20} /> },
    { name: 'Upload Scan', path: '/upload-scan', icon: <Upload size={20} /> },
    { name: 'Symptom Scan', path: '/symptom-scan', icon: <Stethoscope size={20} /> },
    { name: 'Medical Reports', path: '/medical-reports', icon: <ClipboardMinus size={20} /> },
    { name: 'AI Insights', path: '/ai-insights', icon: <BrainCircuit size={20} /> },
    { name: 'Profile', path: '/profile', icon: <UserRoundPen size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      {/* Checkbox Hack for Mobile Toggle */}
      <input type="checkbox" id="sidebar-toggle" className="hidden peer" />

      {/* --- SIDEBAR --- */}
      <aside className="
        fixed inset-y-0 left-0 z-50 bg-[#0a2540] text-white flex flex-col 
        transition-all duration-300 ease-in-out
        w-16 peer-checked:w-72 
        lg:w-80 lg:static lg:translate-x-0
      ">
        
        {/* Toggle Button / Logo Section */}
        <div className="flex items-center p-4 lg:p-6 h-20">
          {/* Mobile: Hamburger/Close inside the sidebar rail */}
          <label htmlFor="sidebar-toggle" className="lg:hidden cursor-pointer text-gray-400 hover:text-white">
            <div className="peer-checked:hidden">
              <Menu size={24} className="mx-auto" />
            </div>
            {/* Show X when the checkbox is checked via CSS peer selectors */}
            <div className="hidden">
               {/* We use a sibling selector trick below to swap icons */}
            </div>
          </label>

          {/* Logo - Hidden on mobile rail, shown on mobile expanded & desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Image src={logo} alt="Logo" width={36} height={36} />
            <h1 className="text-2xl font-bold whitespace-nowrap">
              <span>MediScan</span><span className="text-green-400">AI</span>
            </h1>
          </div>

          {/* Logo for Mobile Expanded State (only visible when checkbox checked) */}
          <div className="hidden peer-checked:flex lg:hidden items-center gap-3 ml-4">
             <Image src={logo} alt="Logo" width={30} height={30} />
             <span className="font-bold whitespace-nowrap">MediScanAI</span>
          </div>
        </div>

        <hr className="border-gray-700/50 mx-4 mb-6" />

        {/* Navigation */}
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
          <button className="flex items-center gap-4 w-full px-3 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all">
            <LogOut size={20} className="flex-shrink-0" />
            <span className="font-medium whitespace-nowrap lg:block hidden peer-checked:block">
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* --- MOBILE OVERLAY --- */}
      <label 
        htmlFor="sidebar-toggle" 
        className="fixed inset-0 bg-black/40 z-40 hidden peer-checked:block lg:hidden transition-opacity"
      />

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col w-full  h-screen overflow-y-auto">
        {/* Mobile Spacer (for the fixed sidebar rail) */}
        <main className="p-4 md:p-8 ml-16 lg:ml-0">
          {children}
        </main>
      </div>

      <style jsx global>{`
        /* Target the text labels based on the hidden checkbox state */
        #sidebar-toggle:checked ~ aside span {
          display: block !important;
        }
        #sidebar-toggle:checked ~ aside {
          width: 288px !important; /* 72 units */
        }
      `}</style>
    </div>
  );
};

export default Sidebar;