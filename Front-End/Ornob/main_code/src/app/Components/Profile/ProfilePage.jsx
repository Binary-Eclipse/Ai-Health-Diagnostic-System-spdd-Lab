'use client';

import { authClient } from "@/lib/auth-client";
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Camera, 
  Save, 
  CheckCircle, 
  Loader2, 
  AlertCircle 
} from "lucide-react";
import Image from "next/image";


const ProfilePage = () => {

  const { data: session, isPending } = authClient.useSession();


  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#14b8a6]" />
      </div>
    );
  }


  if (!session) {
    return (
      <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-4">
        <AlertCircle className="text-red-500" size={48} />
        <p className="text-slate-600 font-medium">Please log in to access your profile.</p>
      </div>
    );
  }

  const { user } = session;

 
  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedName = formData.get("name");
    const updatedImage = formData.get("image");

    try {
      const { data, error } = await authClient.updateUser({
        name: updatedName,
        image: updatedImage,
      });

      if (error) throw error;
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="p-4 md:p-10 lg:p-12 animate-in fade-in duration-700">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Researcher Identity</h1>
        <p className="text-slate-500 mt-1">Update your professional profile and digital avatar.</p>
      </div>

      <form onSubmit={handleUpdate} className="max-w-5xl mx-auto">
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          
          {/* Brand Banner */}
          <div className="h-40 bg-gradient-to-r from-[#14b8a6] to-[#0d9488] relative">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          </div>

          <div className="px-6 md:px-10 pb-12">
            {/* Avatar Section */}
            <div className="relative flex flex-col md:flex-row md:items-end -mt-16 gap-6 mb-12">
              <div className="relative group">
                <div className="h-36 w-36 rounded-[2.5rem] border-[6px] border-white overflow-hidden bg-slate-200 shadow-xl relative">
                  <Image
                    src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=14b8a6&color=fff`}
                    alt="User Avatar"
                    fill
                    className="object-cover"
                    // FIX: unoptimized stops the IDM download popup
                    unoptimized 
                    // FIX: no-referrer allows Google profile images to load on localhost
                    referrerPolicy="no-referrer" 
                  />
                </div>
                <label className="absolute bottom-2 right-2 p-2 bg-white rounded-xl shadow-lg cursor-pointer hover:text-[#14b8a6] border border-slate-50 transition-all">
                  <Camera size={20} />
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>

              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-bold text-slate-800">{user.name}</h2>
                  <CheckCircle className="text-[#14b8a6]" size={22} fill="currentColor" fillOpacity={0.1} />
                </div>
                <p className="text-[#14b8a6] font-bold text-sm tracking-wide uppercase">Verified MediScan AI Member</p>
              </div>
            </div>

            {/* Input Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Full Name Field */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase ml-1 flex items-center gap-1.5">
                  <User size={14} /> Full Name
                </label>
                <input
                  name="name"
                  type="text"
                  defaultValue={user.name}
                  placeholder="Enter your name"
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-teal-50 outline-none transition-all font-medium text-slate-700"
                />
              </div>

              {/* Email Field (Static) */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase ml-1 flex items-center gap-1.5">
                  <Mail size={14} /> Registered Email
                </label>
                <input
                  name="email"
                  type="email"
                  defaultValue={user.email}
                  disabled
                  className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-100 text-slate-400 cursor-not-allowed font-medium"
                />
              </div>

              {/* Image URL Field */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase ml-1 flex items-center gap-1.5">
                  <ShieldCheck size={14} /> Profile Image URL
                </label>
                <input
                  name="image"
                  type="text"
                  defaultValue={user.image}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-teal-50 outline-none transition-all font-medium text-slate-700"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-12 pt-8 border-t border-slate-50 flex flex-wrap gap-4">
              <button
                type="submit"
                className="flex items-center gap-2 px-10 py-4 bg-[#14b8a6] text-white rounded-2xl font-bold hover:bg-[#0d9488] transition-all shadow-lg shadow-teal-100 active:scale-95"
              >
                <Save size={20} /> Save Changes
              </button>
              
              <button
                type="reset"
                className="px-10 py-4 bg-white text-slate-500 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all active:scale-95"
              >
                Reset Fields
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfilePage;