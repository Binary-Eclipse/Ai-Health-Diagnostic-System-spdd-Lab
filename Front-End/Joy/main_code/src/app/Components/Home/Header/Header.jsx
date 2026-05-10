'use client'
import { useState } from 'react';
import { ArrowRight, LogOut, Play, Star, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import heroimg from "../../../../assets/hero_img.jpg";
import logo from "../../../../assets/logo.png";


const Header = () => {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [imgError, setImgError] = useState(false);

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/Authentication_pages");
        },
      },
    });
  };

  const userImage = !imgError && session?.user?.image 
    ? session.user.image 
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(session?.user?.name || 'User')}&background=14b8a6&color=fff`;

  return (
    <>
      <div className="drawer w-full">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content flex flex-col min-h-screen bg-white text-black">
          {/* --- Navbar --- */}
          <div className="navbar w-full bg-white shadow-sm px-4 sm:px-6 lg:px-10 py-2 relative z-50">
            <div className="flex-none lg:hidden">
              <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost text-black">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 stroke-black" fill="none">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
            </div>

            <div className="flex-1 text-2xl font-bold text-black text-center lg:text-left">
            <div className='flex items-center gap-2'>
                <Image
                alt="Logo"
              src={logo}
              width="40"
              height="40">
                </Image> MediScan AI
            </div>
            </div>

            <div className="hidden lg:flex items-center gap-6">
              <a className="text-lg hover:text-[#14b8a6] cursor-pointer transition-colors">Features</a>
              <a className="text-lg hover:text-[#14b8a6] cursor-pointer transition-colors">How it works</a>
              <Link href="/SymptomScan" className="text-lg hover:text-[#14b8a6] transition-colors">Diagnostics</Link>
              
              {!isPending && session ? (
                <div className="flex items-center gap-4">
                  <Link href="/Profile" className="flex items-center gap-2 border-l pl-6 border-gray-200">
                    <div className="avatar">
                      <div className="w-10 h-10 rounded-full ring ring-[#14b8a6] ring-offset-base-100 ring-offset-2 overflow-hidden relative bg-slate-100">
                        <Image 
                          src={userImage} 
                          alt="profile" 
                          fill 
                          className="object-cover"
                          unoptimized 
                          onError={() => setImgError(true)}
                        />
                      </div>
                    </div>
                  </Link>
                  <button onClick={handleLogout} className="btn btn-ghost btn-circle text-red-500 hover:bg-red-50">
                    <LogOut size={20} />
                  </button>
                </div>
              ) : null}

              <Link 
                href="/Dash" 
                className="btn border-none rounded-2xl bg-[#14b8a6] hover:bg-[#0d9488] text-white font-semibold gap-2 px-6 shadow-lg shadow-teal-200/50 transition-all active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                Get Started
              </Link>
            </div>
          </div>

          {/* --- Hero Section --- */}
          <section className="relative flex-1 flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 py-12 lg:py-20 overflow-hidden">
            <div className="w-full lg:w-1/2 space-y-8 z-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-teal-50 text-[#14b8a6] px-4 py-2 rounded-full text-sm font-bold animate-fade-in">
                <Star className="w-4 h-4 fill-current" />
                <span>Next-Gen AI Diagnostics</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
                Your Health, <br />
                <span className="text-[#14b8a6]">AI-Powered.</span>
              </h1>
              
              <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Experience the future of medical scanning. Instant insights, 
                personalized reports, and professional-grade accuracy right from your device.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link href="/Dash" className="btn btn-lg bg-[#14b8a6] hover:bg-[#0d9488] border-none text-white rounded-2xl px-8 shadow-xl shadow-teal-200 group">
                  Start Scanning
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="btn btn-lg btn-outline border-slate-200 text-slate-700 hover:bg-slate-50 rounded-2xl px-8">
                  Watch Demo
                </button>
              </div>

              
            </div>

            <div className="w-full lg:w-1/2 mt-12 lg:mt-0 relative">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white transform transition-transform duration-500">
                <Image 
                  src={heroimg} 
                  alt="Medical AI Illustration" 
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Background Glow Decor */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-100 rounded-full blur-3xl opacity-50 -z-10"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
            </div>
          </section>
        </div>

        {/* --- Sidebar (Mobile) --- */}
        <div className="drawer-side z-[100]">
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
          <ul className="menu w-72 min-h-full bg-white text-black p-4 space-y-2">
            <span className="text-[#14b8a6] text-2xl mb-4 block font-bold">MediScan AI</span>
            
            {!isPending && session && (
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl mb-4">
                 <div className="avatar">
                    <Link href="/Profile" className="w-12 h-12 rounded-full overflow-hidden relative block bg-slate-200">
                      <Image 
                        src={userImage} 
                        alt={session.user.name || "User"} 
                        fill
                        className="object-cover"
                        unoptimized
                        onError={() => setImgError(true)}
                      />
                    </Link>
                 </div>
                 <div className="overflow-hidden">
                    <p className="font-bold text-sm truncate w-32">{session.user.name}</p>
                    <button onClick={handleLogout} className="text-xs text-red-500 font-medium">Logout</button>
                 </div>
              </div>
            )}

            <li><a className="hover:bg-gray-100 rounded-lg">Features</a></li>
            <li><a className="hover:bg-gray-100 rounded-lg">How it works</a></li>
            <li><Link href="/SymptomScan" className="hover:bg-gray-100 rounded-lg">Diagnostics</Link></li>

            <Link 
              href="/Dash" 
              className="btn bg-[#14b8a6] hover:bg-[#0d9488] border-none text-white font-semibold mt-4 gap-2"
            >
              <Play className="w-4 h-4" />
              Get Started
            </Link>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;