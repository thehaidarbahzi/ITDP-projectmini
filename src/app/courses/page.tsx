import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookOpen } from "lucide-react";
import Link from "next/link";

const categoryList = [
  { name: "Fakultas Biologi", count: "54" },
  { name: "Fakultas Ekonomika dan Bisnis", count: "95" },
  { name: "Fakultas Farmasi", count: "242" },
  { name: "Fakultas Filsafat", count: "113" },
];

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <Header />
      <main className="flex-1 pt-24">
        <div className="bg-white border-b border-slate-200 py-10">
          <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-xs text-[#475569]">Beranda / Kategori Kursus</p>
              <h1 className="text-2xl font-bold text-[#0F172A]">Kategori Kursus</h1>
            </div>
            <input placeholder="Cari fakultas atau mata kuliah..." className="w-full md:w-72 px-4 py-2 border border-slate-200 rounded-lg bg-white" />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6 py-10 min-h-[60vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryList.map(c => (
              <Link key={c.name} href="/courses" className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-4 w-4 text-[#0B3B60]" />
                  <span className="text-sm text-[#0F172A]">{c.name}</span>
                </div>
                <span className="text-xs font-medium text-[#0B3B60] bg-blue-50 px-2 py-1 rounded-full">{c.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
