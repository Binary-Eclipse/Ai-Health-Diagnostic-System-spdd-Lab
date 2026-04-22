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

  const handleAuth = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    // Variable to store the result of whichever action we take
    let response;

    try {
      if (isLogin) {
        // --- ACTUAL LOGIN LOGIC ---
        console.log("Logging in...", userData.email);
        response = await authClient.signIn.email({
          email: userData.email,
          password: userData.password,
          callbackURL: "/",
        });
      } else {
        // --- ACTUAL SIGN UP LOGIC ---
        console.log("Signing up...", userData.email);
        response = await authClient.signUp.email({
          name: userData.name,
          email: userData.email,
          password: userData.password,
          callbackURL: "/",
        });
      }

      // Destructure the response we just got
      const { data, error } = response;

      if (error) {
        alert(error.message);
        return;
      }

      if (data) {
        alert(isLogin ? "Welcome back!" : `Welcome ${userData.name}!`);
        // Optional: window.location.href = "/dashboard";
      }
    } catch (err) {
      console.error("Auth Exception:", err);
      alert("An unexpected error occurred.");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#19bf82] to-slate-100 p-4 font-sans">
      <div className="relative w-full max-w-4xl h-[650px] md:h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Logo Section */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none text-center">
          <div className="bg-white p-2 rounded-full shadow-md mb-2 pointer-events-auto">
            <Image src={logo} alt="Logo" width={40} height={40} priority />
          </div>
          <h1 className="font-bold text-lg tracking-wide flex">
            <span className={`text-[#19bf82] ${!isLogin ? "md:text-white" : "md:text-[#19bf82]"}`}>Medi</span>
            <span className={`text-[#19bf82] ${isLogin ? "md:text-white" : "md:text-[#19bf82]"}`}>scan</span>
          </h1>
        </div>

        {/* Sliding Overlay for Desktop */}
        <div className={`hidden md:flex absolute top-0 left-0 h-full w-1/2 bg-[#19bf82] z-40 transition-transform duration-700 ease-in-out items-center justify-center text-white ${isLogin ? "translate-x-full" : "translate-x-0"}`}>
          <div className="text-center px-12 transition-all duration-700">
            <h2 className="text-3xl font-bold mb-4">{isLogin ? "New Here?" : "Welcome Back!"}</h2>
            <p className="mb-8 text-white/80 text-sm leading-relaxed">
              {isLogin ? "Sign up and discover a great amount of new opportunities!" : "To keep connected with us please login with your personal info"}
            </p>
            <button onClick={toggleAuthMode} className="px-12 py-3 border-2 border-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-[#19bf82] transition-all">
              {isLogin ? "Register" : "Sign In"}
            </button>
          </div>
        </div>

        <div className="relative w-full h-full flex">
          {/* Login Form */}
          <div className={`w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-12 transition-all duration-700 ${!isLogin && "md:opacity-0 md:pointer-events-none"} ${isLogin ? "z-20 opacity-100" : "z-10 opacity-0 md:opacity-0 absolute md:relative"}`}>
            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Login</h2>
            <p className="text-gray-400 text-sm mb-8">Enter your credentials to continue</p>
            <form className="w-full space-y-4" onSubmit={handleAuth}>
              <AuthInput type="email" name="email" placeholder="Email Address" isLogin={isLogin} />
              <AuthInput 
                type={showPassword ? "text" : "password"} 
                name="password" 
                placeholder="Password" 
                isPassword 
                isLogin={isLogin}
                showPassword={showPassword} 
                togglePassword={() => setShowPassword(!showPassword)} 
              />
              <button type="submit" className="w-full bg-[#19bf82] text-white py-3.5 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all">Login</button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div className={`w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-12 transition-all duration-700 ${isLogin && "md:opacity-0 md:pointer-events-none"} ${!isLogin ? "z-20 opacity-100" : "z-10 opacity-0 md:opacity-0 absolute md:relative"}`}>
            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">Create Account</h2>
            <p className="text-gray-400 text-sm mb-8">Join our medical community today</p>
            <form className="w-full space-y-4" onSubmit={handleAuth}>
              <AuthInput type="text" name="name" placeholder="Full Name" isLogin={isLogin} />
              <AuthInput type="email" name="email" placeholder="Email Address" isLogin={isLogin} />
              <AuthInput 
                type={showPassword ? "text" : "password"} 
                name="password" 
                placeholder="Password" 
                isPassword 
                isLogin={isLogin}
                showPassword={showPassword} 
                togglePassword={() => setShowPassword(!showPassword)} 
              />
              <button type="submit" className="w-full bg-[#19bf82] text-white py-3.5 rounded-xl font-bold shadow-lg hover:brightness-95 transition-all">Sign Up</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthInput({ type, name, placeholder, isPassword, showPassword, togglePassword, isLogin }) {
 
  const passPattern = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$";

  return (
    <div className="relative w-full">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
       
        pattern={name === "password" && !isLogin ? passPattern : undefined}
        title={name === "password" && !isLogin ? "Min 8 characters, at least one uppercase letter, one lowercase letter, and one number." : undefined}
       
        className="peer w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#19bf82] transition-all text-gray-900 placeholder:text-gray-400 invalid:not(:placeholder-shown):border-red-500 invalid:not(:placeholder-shown):text-red-600"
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