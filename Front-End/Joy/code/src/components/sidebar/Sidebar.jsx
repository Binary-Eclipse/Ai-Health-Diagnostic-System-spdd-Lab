import { Brain, BrainCircuit, ClipboardMinus, Grid2X2, LogOut, Menu, Stethoscope, Upload, UserRoundPen, X } from 'lucide-react';
import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import Dashboard from '../dashboard_sec/dashboard/Dashboard';



const dashboard_cards = fetch(`${import.meta.env.BASE_URL}dashboard.json`).then(res => res.json());







const Sidebar = () => {



  // pagination
  const [pagination, setPagination] = useState("")
  const page = (page_name) => {
    setPagination(page_name);
  }

  // menubar
  const [show, setShow] = useState(false)
  const menu_show = () => {
    setShow(!show);
  }

  return (
    <>
      <div className='flex bg-white'>


        <div
          className={`fixed top-0 left-0 inset-y-0 bg-[#0a2540] z-50
  transition-all duration-500
  ${show ? "w-64" : "w-15 "} md:w-72 lg:w-80
  px-3 md:px-5 flex flex-col overflow-y-auto`}
        >

          <div className='md:hidden mt-10 mb-5'>
            <button onClick={menu_show}>
              {show ? <X /> : <Menu></Menu>}
            </button>
          </div>

          {/* Logo */}
          <div className="text-xl md:text-2xl lg:text-3xl font-bold md:flex items-center hidden gap-3 py-6">
            <img src={logo} alt="Logo" className="w-8 h-8 md:w-10 md:h-10" />
            <h1 className="text-green-200">
              <a href="/"><span className="mr-1 font-semibold text-white">MediScan</span>AI</a>
            </h1>
          </div>

          <hr className="border-gray-600" />

          {/* Menu */}
          <ul className={`mt-6 flex-col space-y-3 transition-all duration-300 ${show ? "flex" : "hidden"} md:flex`}>    <li onClick={() => page("dashboard")} className={`cursor-pointer flex items-center gap-3 duration-500 text-white p-3 rounded-xl ${pagination === "dashboard" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
            <Grid2X2 size={20} /> Dashboard
          </li>

            <li onClick={() => page("upload_scan")} className={`cursor-pointer flex items-center gap-3 text-white p-3 rounded-xl ${pagination === "upload_scan" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
              <Upload size={20} /> Upload Scan
            </li>

            <li onClick={() => page("symptom_scan")} className={`cursor-pointer flex items-center gap-3 text-white p-3 rounded-xl ${pagination === "symptom_scan" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
              <Stethoscope size={20} /> Symptom Scan
            </li>

            <li onClick={() => page("medi_report")} className={`cursor-pointer flex items-center gap-3 text-white p-3 rounded-xl ${pagination === "medi_report" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
              <ClipboardMinus size={20} /> Medical Reports
            </li>

            <li onClick={() => page("ai")} className={`cursor-pointer flex items-center gap-3 text-white p-3 rounded-xl ${pagination === "ai" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
              <BrainCircuit size={20} /> AI Insights
            </li>

            <li onClick={() => page("profile")} className={`cursor-pointer flex items-center gap-3 text-white p-3 rounded-xl ${pagination === "profile" ? "bg-green-500" : "bg-[#0b344a]"} hover:bg-green-500 transition`}>
              <UserRoundPen size={20} /> Profile
            </li>
          </ul>

          <div className={`mt-auto pb-5 ${show ? "flex" : "hidden"} md:flex`}>
            <hr className="border-gray-600 mb-3" />

            <button onClick={() => page("logout")} className={`cursor-pointer flex mt-2 ${pagination === "logout" ? "bg-green-500" : "bg-[#0b344a]"} items-center gap-2 w-full text-left text-white p-3 rounded-xl hover:bg-green-500 transition`}>
              <LogOut size={18} />
              LogOut
            </button>
          </div>

        </div>
        <div className={`ml-[60px] md:ml-72 lg:ml-80 flex-1 overflow-y-auto min-h-[100dvh] bg-gray-50`}>
          {pagination === "dashboard" && (
            <Dashboard dashboard_cards={dashboard_cards} />
          )}
          {/* Add other pages here when implemented */}
        </div>

      </div>
    </>
  );
};

export default Sidebar;