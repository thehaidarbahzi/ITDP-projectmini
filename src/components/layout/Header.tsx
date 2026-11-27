"use client";

import Link from "next/link";
import { LogIn, User, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import ELOKLogo from "@/components/layout/Logo";

const topBarLinks = [
  { href: "https://ugm.ac.id", label: "Kabar UGM" },
  { href: "https://ugm.ac.id", label: "Koran UGM" },
  { href: "https://ugm.ac.id", label: "Simaster" },
  { href: "https://ugm.ac.id", label: "Webmail" },
];

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/courses", label: "Kursus" },
  { href: "/help", label: "Bantuan" },
  { href: "/about", label: "Tentang" },
];

interface AuthUser { name: string; email: string; }

export function Header() {
  const [user, setUser] = useState<AuthUser | null>(null);
  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => setUser(d.user)).catch(() => setUser(null));
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-[#072A45]">
        <div className="mx-auto max-w-6xl px-6 flex h-9 items-center justify-center gap-6">
          {topBarLinks.map((l) => (
            <a key={l.label} href={l.href} className="text-xs text-white/90 hover:text-white">{l.label}</a>
          ))}
        </div>
      </div>
      <nav className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-6 flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="eLOK Home"><ELOKLogo /></Link>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium text-[#0F172A] hover:text-[#0B3B60]">{l.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link href="/account" className="text-sm text-[#475569]">{user.name}</Link>
                <Link href="/auth/logout" className="text-sm text-[#475569]">Keluar</Link>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm px-3 py-1.5 border border-slate-300 rounded-lg text-[#0F172A]">SSO UGM</Link>
                <Link href="/auth/login" className="text-sm text-[#475569]">Masuk</Link>
                <Link href="/auth/register" className="text-sm px-4 py-2 bg-[#0B3B60] text-white rounded-lg">Daftar</Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
