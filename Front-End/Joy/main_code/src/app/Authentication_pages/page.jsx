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

    if (!userData.email || !userData.password) return;

    try {
      let response;

      if (isLogin) {
        response = await authClient.signIn.email({
          email: userData.email,
          password: userData.password,
          callbackURL: "/",
        });
      } else {
        response = await authClient.signUp.email({
          name: userData.name,
          email: userData.email,
          password: userData.password,
          callbackURL: "/",
        });
      }

      const data = response?.data;
      const error = response?.error;

      if (error) {
        alert(error.message || "Authentication failed");
        return;
      }

      if (data) {
        alert(isLogin ? "Welcome back!" : `Welcome ${userData.name}!`);
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#19bf82] to-slate-100 p-4">

      <div className="relative w-full max-w-4xl h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* LOGO */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
          <div className="bg-white p-2 rounded-full shadow-md mb-2">
            <Image src={logo} alt="Logo" width={40} height={40} />
          </div>
          <h1 className="font-bold text-lg text-[#19bf82]">
            MediscanAI
          </h1>
        </div>

        {/* CONTAINER */}
        <div className="flex w-full h-full">

          {/* LOGIN */}
          <div className={`w-full md:w-1/2 flex flex-col justify-center p-10 transition-all ${!isLogin && "md:opacity-0 md:pointer-events-none"}`}>

            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">
              Login
            </h2>

            <form onSubmit={handleAuth} className="space-y-4">

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
              />

              <PasswordInput
                name="password"
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                isLogin={isLogin}
              />

              <button className="w-full bg-[#19bf82] text-white py-3 rounded-xl">
                Login
              </button>

            </form>
          </div>

          {/* SIGNUP */}
          <div className={`w-full md:w-1/2 flex flex-col justify-center p-10 transition-all ${isLogin && "md:opacity-0 md:pointer-events-none"}`}>

            <h2 className="text-3xl font-bold text-[#19bf82] mb-2">
              Sign Up
            </h2>

            <form onSubmit={handleAuth} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
              />

              <PasswordInput
                name="password"
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                isLogin={isLogin}
              />

              <button className="w-full bg-[#19bf82] text-white py-3 rounded-xl">
                Sign Up
              </button>

            </form>
          </div>

        </div>

        {/* TOGGLE */}
        <div className="absolute bottom-6 w-full text-center">
          <button
            onClick={toggleAuthMode}
            className="text-[#19bf82] font-semibold"
          >
            {isLogin ? "Create account" : "Already have an account?"}
          </button>
        </div>

      </div>
    </div>
  );
}

/* ================= PASSWORD INPUT ================= */

function PasswordInput({ name, showPassword, setShowPassword, isLogin }) {
  const passPattern =
    "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,}$";

  const isSignupPassword = name === "password" && !isLogin;

  return (
    <div className="relative">

      <input
        type={showPassword ? "text" : "password"}
        name={name}
        placeholder="Password"
        required
        pattern={isSignupPassword ? passPattern : undefined}
        title={
          isSignupPassword
            ? "8+ chars, uppercase, lowercase, number, special char"
            : undefined
        }
        className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2"
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>

    </div>
  );
}