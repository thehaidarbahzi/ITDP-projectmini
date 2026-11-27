"use client";
import Link from "next/link";
import ELOKLogo from "@/components/layout/Logo";
import { RegisterForm } from "@/components/auth/AuthCard";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Buat Akun eLOK</h1>
          <p className="text-sm text-[#475569] mb-6">Daftar untuk mengakses kursus terbuka UGM</p>
          <RegisterForm />
          <div className="text-center text-sm text-[#475569] mt-4">
            <Link href="/auth/login" className="text-[#0B3B60] hover:underline">Sudah punya akun? Masuk Sekarang</Link>
          </div>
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
