"use client"
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#14b8a6] text-white text-center px-4">

      {/* Medical Icon + Pulse */}
      <div className="mb-8">
        <div className="relative w-32 h-32 mx-auto">

          {/* Cross */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-28 bg-white rounded-md"></div>
            <div className="absolute w-28 h-10 bg-white rounded-md"></div>
          </div>

          {/* Pulse Ring */}
          <span className="absolute inset-0 rounded-full border-4 border-white animate-ping opacity-70"></span>
        </div>
      </div>

      {/* Text */}
      <h1 className="text-7xl font-extrabold">404</h1>

      <h2 className="text-2xl md:text-3xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="mt-2 text-white/80 max-w-md">
        Oops! This page is missing… like a heartbeat out of rhythm.
      </p>

      {/* Button */}
      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-white text-[#14b8a6] font-semibold rounded-xl shadow-md hover:bg-gray-100 transition"
      >
        Go Back Home
      </Link>

      {/* Heartbeat Line */}
      <div className="mt-10 w-full max-w-md overflow-hidden">
        <div className="h-1 bg-white/30 relative">
          <div className="absolute h-1 w-1/3 bg-white animate-pulse-line"></div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes pulseLine {
          0% { left: -30%; }
          50% { left: 50%; }
          100% { left: 100%; }
        }
        .animate-pulse-line {
          animation: pulseLine 2s linear infinite;
        }
      `}</style>

    </div>
  );
}