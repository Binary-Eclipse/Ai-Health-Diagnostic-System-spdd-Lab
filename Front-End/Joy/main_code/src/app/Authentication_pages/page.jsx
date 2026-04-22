"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import logo from "../../assets/logo.png";
import { authClient } from "@/lib/auth-client";




export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setShowPassword(false);
  };

  const handleAuth = async(e) => {
    e.preventDefault();
    const formData=new FormData(e.currentTarget);
    const userData=Object.fromEntries(formData.entries());
    console.log(isLogin ? "Logging in..." : "Signing up...", userData);
    const { data, error } = await authClient.signUp.email({
    name: userData.name, 
    email: userData.email, 
    password: userData.password, 
    callbackURL: "/",
});

console.log(data,error);
if(error){
    alert(error.message);
}
if(data){
    alert(`isLogin?"Logged In":"Signed Up"`)
}

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#19bf82] to-slate-100 p-4 font-sans">
      <div className="relative w-full max-w-4xl h-[650px] md:h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        
   
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none text-center">
          <div className="bg-white p-2 rounded-full shadow-md mb-2 pointer-events-auto">
            <Image src={logo} alt="Logo" width={40} height={40} priority />
          </div>
        <h1 className="font-bold text-lg tracking-wide flex">
            <span className={`text-[#19bf82] ${!isLogin ? "md:text-white" : "md:text-[#19bf82]"}`}>
              Medi
            </span>
            <span className={`text-[#19bf82] ${isLogin ? "md:text-white" : "md:text-[#19bf82]"}`}>
              scan
            </span>
          </h1>
        </div>

    
        <div
          className={`hidden md:flex absolute top-0 left-0 h-full w-1/2 bg-[#19bf82] z-40 transition-transform duration-700 ease-in-out items-center justify-center text-white
          ${isLogin ? "translate-x-full" : "translate-x-0"}`}
        >
          <div className="text-center px-12 transition-all duration-700">
            <h2 className="text-3xl font-bold mb-4">
              {isLogin ? "New Here?" : "Welcome Back!"}
            </h2>
            <p className="mb-8 text-white/80 text-sm leading-relaxed">
              {isLogin
                ? "Sign up and discover a great amount of new opportunities!"
                : "To keep connected with us please login with your personal info"}
            </p>
            <button
              onClick={toggleAuthMode}
              className="px-12 py-3 border-2 border-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-[#19bf82] transition-all"
            >
              {isLogin ? "Register" : "Sign In"}
            </button>
          </div>
        </div>

        
        <div className="relative w-full h-full flex">
          
       
          <div className={`w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-12 transition-all duration-700 
            ${!isLogin && "md:opacity-0 md:pointer-events-none"} 
            ${isLogin ? "z-20 opacity-100" : "z-10 opacity-0 md:opacity-0 absolute md:relative"}`}>
            
            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Login</h2>
            <p className="text-gray-400 text-sm mb-8">Enter your credentials to continue</p>
            <form className="w-full space-y-4" >
              <AuthInput type="email" name="email" placeholder="Email Address" />
              <AuthInput 
                type={showPassword ? "text" : "password"} 
                name="password"
                placeholder="Password" 
                isPassword 
                showPassword={showPassword} 
                togglePassword={() => setShowPassword(!showPassword)} 
              />
              <button type="submit" className="w-full bg-[#19bf82] text-white py-3.5 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all">
                Login
              </button>
            </form>
            <button onClick={toggleAuthMode} className="mt-6 text-sm text-gray-500 md:hidden">
              New here? <span className="text-[#19bf82] font-bold">Register Now</span>
            </button>
          </div>

          {/* SIGN UP FORM (Always on the Right side for desktop) */}
          <div className={`w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-12 transition-all duration-700
            ${isLogin && "md:opacity-0 md:pointer-events-none"}
            ${!isLogin ? "z-20 opacity-100" : "z-10 opacity-0 md:opacity-0 absolute md:relative"}`}>
            
            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Create Account</h2>
            <p className="text-gray-400 text-sm mb-8">Join our medical community today</p>
            <form className="w-full space-y-4" onSubmit={handleAuth}>
              <AuthInput type="text" name="name" placeholder="Full Name" />
              <AuthInput type="email" name="email" placeholder="Email Address" />
              <AuthInput 
                type={showPassword ? "text" : "password"} 
                name="password"
                placeholder="Password" 
                isPassword 
                showPassword={showPassword} 
                togglePassword={() => setShowPassword(!showPassword)} 
              />
              <button type="submit" className="w-full bg-[#19bf82] text-white py-3.5 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all">
                Sign Up
              </button>
            </form>
            <button onClick={toggleAuthMode} className="mt-6 text-sm text-gray-500 md:hidden">
              Already a member? <span className="text-[#19bf82] font-bold">Sign In</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

function AuthInput({ type, name, placeholder, isPassword, showPassword, togglePassword }) {
  return (
    <div className="relative w-full">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#19bf82] focus:bg-white transition-all text-gray-900 placeholder:text-gray-400"
      />
      {isPassword && (
        <button
          type="button"
          onClick={togglePassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#19bf82] p-1"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );
}