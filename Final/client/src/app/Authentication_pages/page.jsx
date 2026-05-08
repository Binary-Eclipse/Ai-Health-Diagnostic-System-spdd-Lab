"use client";
import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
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
    try {
      const response = isLogin
        ? await authClient.signIn.email({ email: userData.email, password: userData.password, callbackURL: "/dashboard" })
        : await authClient.signUp.email({ name: userData.name, email: userData.email, password: userData.password, callbackURL: "/dashboard" });
      if (response?.error) alert(response.error.message);
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f8fafc] md:bg-slate-200 p-0 md:p-6 font-sans">
      {/* Main Container */}
      <div className="relative w-full max-w-[1000px] h-full md:h-[650px] bg-white md:rounded-[2.5rem] shadow-none md:shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* --- LEFT SIDE: THE FORM (Adapts to Mobile) --- */}
        <div className={`w-full md:w-1/2 h-full flex flex-col justify-center px-8 sm:px-16 py-12 transition-all duration-500 ease-in-out z-20 ${
          !isLogin && "md:translate-x-full"
        }`}>
          <div className="mb-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <Image src={logo} alt="Logo" width={36} height={36} />
              <span className="font-bold text-xl tracking-tight text-slate-800">MediScanAI</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              {isLogin ? "Welcome back" : "Create account"}
            </h2>
            <p className="text-slate-500 mt-2">
              {isLogin ? "Please enter your details to sign in." : "Fill in the details to get started."}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Full Name</label>
                <input type="text" name="name" placeholder="Enter Your Name" required className="w-full px-4 py-3.5 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#19bf82]/20 focus:border-[#19bf82] transition-all" />
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Email Address</label>
              <input type="email" name="email" placeholder="email@.com" required className="w-full px-4 py-3.5 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#19bf82]/20 focus:border-[#19bf82] transition-all" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Password</label>
              <PasswordInput name="password" showPassword={showPassword} setShowPassword={setShowPassword} />
            </div>

            <button className="w-full bg-[#19bf82] hover:bg-[#16a36f] text-white font-bold py-4 rounded-xl shadow-lg shadow-green-100 transition-all transform active:scale-[0.98] mt-4">
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Mobile Footer Toggle */}
          <div className="mt-8 text-center md:hidden">
            <p className="text-slate-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button onClick={toggleAuthMode} className="ml-2 text-[#19bf82] font-bold underline">
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        </div>

        {/* --- RIGHT SIDE: DECORATIVE / OVERLAY (Hidden on Mobile) --- */}
        <div className={`hidden md:flex absolute top-0 left-0 w-1/2 h-full bg-[#19bf82] transition-transform duration-700 ease-in-out z-30 flex-col items-center justify-center text-white px-12 text-center ${
          isLogin ? "translate-x-0" : "translate-x-0"
        } ${isLogin ? "md:translate-x-0" : "md:translate-x-0"} overflow-hidden`}
        style={{ transform: isLogin ? 'translateX(100%)' : 'translateX(0%)' }}>
          
          {/* Abstract background shapes */}
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#0a2540]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl font-extrabold leading-tight">
              {isLogin ? "Join our health community" : "Welcome back, Researcher"}
            </h2>
            <div className="space-y-4 text-green-50/80">
              <p className="flex items-center gap-3 justify-center"><CheckCircle2 size={18}/> AI-Powered Diagnostic Scans</p>
              <p className="flex items-center gap-3 justify-center"><CheckCircle2 size={18}/> Secure Medical History</p>
              <p className="flex items-center gap-3 justify-center"><CheckCircle2 size={18}/> Real-time Health Insights</p>
            </div>
            
            <button 
              onClick={toggleAuthMode}
              className="mt-8 px-10 py-3.5 border-2 border-white/30 bg-white/10 backdrop-blur-md rounded-full font-bold hover:bg-white hover:text-[#19bf82] transition-all flex items-center gap-2 mx-auto"
            >
              {isLogin ? "SIGN UP NOW" : "SIGN IN TO ACCOUNT"} <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

function PasswordInput({ name, showPassword, setShowPassword }) {
  return (
    <div className="relative">
      <input 
        type={showPassword ? "text" : "password"} 
        name={name} 
        placeholder="••••••••" 
        required 
        className="w-full px-4 py-3.5 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#19bf82]/20 focus:border-[#19bf82] transition-all" 
      />
      <button 
        type="button" 
        onClick={() => setShowPassword(!showPassword)} 
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#19bf82] transition-colors"
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
}