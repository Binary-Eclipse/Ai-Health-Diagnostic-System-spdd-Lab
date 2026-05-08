"use client";

import React from 'react';
import { UserRoundPen, Mail, User, ShieldCheck } from 'lucide-react';
import { useSession } from '@/lib/auth-client';

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  if (isPending) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-3 mb-8">
        <UserRoundPen className="text-emerald-600 w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Profile</h1>
          <p className="text-slate-500 text-sm">Your account information</p>
        </div>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-4 shadow">
          <User className="text-emerald-600 w-12 h-12" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">{user?.name || 'User'}</h2>
        <p className="text-slate-500 text-sm">{user?.email || ''}</p>
      </div>

      {/* Info cards */}
      <div className="space-y-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <User className="text-emerald-600 w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Full Name</p>
            <p className="text-slate-800 font-medium">{user?.name || '—'}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <Mail className="text-emerald-600 w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Email Address</p>
            <p className="text-slate-800 font-medium">{user?.email || '—'}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <ShieldCheck className="text-emerald-600 w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Email Verified</p>
            <p className="text-slate-800 font-medium">{user?.emailVerified ? 'Yes' : 'Not yet verified'}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
            <User className="text-slate-400 w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">User ID</p>
            <p className="text-slate-500 font-mono text-xs">{user?.id || '—'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}