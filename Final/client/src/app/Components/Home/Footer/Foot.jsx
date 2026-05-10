import React from 'react';
import Link from 'next/link';

const Foot = () => {
    return (
       <>
       <section className="bg-gradient-to-r from-teal-600 to-green-500 text-white py-20 px-6 text-center">
  <h1 className="text-4xl md:text-5xl font-bold mb-6">
    Ready to Get Your Health Insights?
  </h1>

  <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
    Join thousands of users who trust MediScan AI for accurate health diagnostics
  </p>

  <Link href="/Dash" className="bg-white  px-6 py-3 rounded-lg font-medium 
                     hover:bg-gray-100 transition duration-300 inline-flex items-center gap-2 text-green-600">
    Start Your Diagnosis Now
    <span>→</span>
  </Link>
</section>

<footer className="bg-[#0B2A44] text-white py-16 px-6">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
    
    {/* Logo + Description */}
    <div>
      <div className="flex items-center gap-3 mb-4">
       
       <section className='flex gap-2 items-center justify-center text-3xl'>
         <span className="text-[#14b8a6] text-3xl font-bold">Logo</span>MediScan AI
</section>
        
      </div>
      <p className="text-slate-400 text-sm">
        Advanced AI-powered health diagnostic platform for instant medical insights.
      </p>
    </div>

    {/* Product */}
    <div>
      <h3 className="font-semibold mb-4">Product</h3>
      <ul className="space-y-2 text-slate-400">
        <li>Features</li>
        <li>Diagnostics</li>
        <li>Pricing</li>
      </ul>
    </div>

    {/* Company */}
    <div>
      <h3 className="font-semibold mb-4">Company</h3>
      <ul className="space-y-2 text-slate-400">
        <li>
          <Link href="https://github.com/Binary-Eclipse/Ai-Health-Diagnostic-System-spdd-Lab" target="_blank" className="text-white font-bold hover:text-green-400 transition">
            About
          </Link>
        </li>
        <li>Blog</li>
        <li>Careers</li>
      </ul>
    </div>

    {/* Legal */}
    <div>
      <h3 className="font-semibold mb-4">Legal</h3>
      <ul className="space-y-2 text-slate-400">
        <li>Privacy</li>
        <li>Terms</li>
        <li>HIPAA Compliance</li>
      </ul>
    </div>

  </div>

  {/* Bottom */}
  <div className="border-t border-white/10 mt-10 pt-6 text-center text-white/60 text-sm">
    © 2026 MediScan AI. All rights reserved.
  </div>
</footer>
       </>
    );
};

export default Foot;