"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react"; 
import logo from "../../assets/logo.png"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#19bf82] to-slate-100 p-4 font-sans">
      <div className="relative w-full max-w-4xl h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden flex">
        
       
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none text-center">
          
            <Image src={logo} alt="Logo" width={40} height={40} priority />
          
          <h1 className="text-xl font-bold tracking-tight transition-colors duration-500 flex">
            <span className={!isLogin ? "text-white" : "text-[#19bf82]"}>Medi</span>
            <span className={isLogin ? "text-white" : "text-[#19bf82]"}>scan</span>
          </h1>
        </div>

       
        <div className={`absolute top-0 right-0 h-full w-1/2 flex flex-col items-center justify-center p-12 transition-all duration-700 ${isLogin ? "opacity-0 pointer-events-none z-0" : "opacity-100 z-20"}`}>
          <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Create Account</h2>
          <p className="text-gray-400 text-sm mb-8">Join our medical community</p>
          <form className="w-full space-y-4" onSubmit={(e) => e.preventDefault()}>
            <AuthInput type="text" placeholder="Full Name" />
            <AuthInput type="email" placeholder="Email Address" />
            <AuthInput 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              isPassword 
              showPassword={showPassword} 
              togglePassword={() => setShowPassword(!showPassword)} 
            />
            <button className="w-full bg-[#19bf82] text-white py-3 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all active:scale-95">
              Sign Up
            </button>
          </form>
        </div>

      
        <div className={`absolute top-0 left-0 h-full w-1/2 flex flex-col items-center justify-center p-12 transition-all duration-700 ${!isLogin ? "opacity-0 pointer-events-none z-0" : "opacity-100 z-20"}`}>
          <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Welcome Back</h2>
          <p className="text-gray-400 text-sm mb-8">Please enter your credentials</p>
          <form className="w-full space-y-4" onSubmit={(e) => e.preventDefault()}>
            <AuthInput type="email" placeholder="Email Address" />
            <AuthInput 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              isPassword 
              showPassword={showPassword} 
              togglePassword={() => setShowPassword(!showPassword)} 
            />
            <button className="w-full bg-[#19bf82] text-white py-3 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all active:scale-95">
              Login
            </button>
          </form>
        </div>

       
        <div
          className={`absolute top-0 left-0 h-full w-1/2 bg-[#19bf82] z-30 flex flex-col items-center justify-center text-white transition-transform duration-700 ease-in-out shadow-2xl ${
            isLogin ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="text-center px-12">
            <h2 className="text-3xl font-bold mb-4">
              {isLogin ? "New Here?" : "Already a Member?"}
            </h2>
            <p className="mb-8 text-white/80 text-sm leading-relaxed max-w-[280px]">
              {isLogin
                ? "Sign up and discover a great amount of new opportunities!"
                : "To keep connected with us please login with your personal info"}
            </p>
            <button
              onClick={toggleAuthMode}
              className="px-12 py-3 border-2 border-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-[#19bf82] transition-all active:scale-95"
            >
              {isLogin ? "Register" : "Sign In"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}


function AuthInput({ type, placeholder, isPassword, showPassword, togglePassword }) {
  return (
    <div className="relative w-full group">
      <input
        type={type}
        placeholder={placeholder}
        required
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#19bf82] focus:bg-white focus:border-transparent transition-all text-gray-900 placeholder:text-gray-400 shadow-sm"
      />
      {isPassword && (
        <button
          type="button"
          onClick={togglePassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#19bf82] transition-colors p-1"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );
}