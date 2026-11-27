"use client";
import Link from "next/link";
import ELOKLogo from "@/components/layout/Logo";
import { LoginForm } from "@/components/auth/AuthCard";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="bg-blue-50 border border-blue-200 text-slate-700 text-xs p-3 rounded-lg mb-6">
            UGM members should log in directly via SSO UGM without registering. / Bagi yang sudah memiliki akun SSO UGM, tidak perlu mendaftar.
          </div>
          <button className="w-full bg-[#0B3B60] text-white font-semibold py-3 px-6 rounded-lg mb-4">Login SSO UGM</button>
          <div className="text-center text-xs text-[#475569] mb-4">atau masuk dengan akun umum</div>
          <LoginForm />
        </div>
        <div className="hidden md:flex flex-col justify-between p-10 text-white bg-[#0B3B60]">
          <div>
            <ELOKLogo />
            <h2 className="text-2xl font-bold mt-6">eLOK UGM</h2>
            <p className="text-sm mt-2 text-slate-200">Platform pembelajaran daring Universitas Gadjah Mada.</p>
          </div>
          <ul className="text-sm space-y-2 text-slate-200">
            <li>• Akses kursus terbuka UGM</li>
            <li>• Belajar fleksibel</li>
            <li>• Pengakuan kredit</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
