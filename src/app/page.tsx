import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, BookOpen, List } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-[113px] bg-slate-50">
        <div className="mx-auto max-w-6xl px-6">
          {/* Hero Section */}
          <section className="py-16 lg:py-24" aria-labelledby="hero-heading">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0B3B60] text-sm font-medium rounded-full mb-4">
                  Platform Pembelajaran Daring UGM
                </div>
                <h1 id="hero-heading" className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
                  Selamat datang di eLOK
                </h1>
                <p className="text-lg text-[#475569] mb-8 leading-relaxed">
                  eLOK adalah sistem pembelajaran daring Universitas Gadjah Mada yang menyediakan akses terbuka untuk berbagi pengetahuan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/auth/register">
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B3B60] hover:bg-[#0a2f4d] text-white font-semibold rounded-lg transition-colors">
                      Gabung Sekarang
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                  <Link href="/courses">
                    <button className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-[#0B3B60] text-[#0F172A] font-semibold rounded-lg transition-colors">
                      Jelajahi Kursus
                    </button>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-[#0F172A]">Kursus Aktif</h3>
                    <span className="text-xs text-[#475569] bg-slate-100 px-2 py-1 rounded">Live</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { name: "Pengantar Biologi Molekuler", progress: 75, students: 1240 },
                      { name: "Ekonomi Mikro Dasar", progress: 60, students: 890 },
                      { name: "Farmakologi Klinik", progress: 45, students: 567 },
                    ].map((course, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#0F172A]">{course.name}</span>
                          <BookOpen className="h-4 w-4 text-[#0B3B60]" />
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                          <div className="bg-[#0B3B60] h-2 rounded-full" style={{ width: `${course.progress}%` }} />
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#475569]">
                          <span>{course.progress}% selesai</span>
                          <span>{course.students.toLocaleString()} mahasiswa</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-16 bg-white rounded-2xl shadow-sm border border-slate-200 mb-16" aria-labelledby="stats-heading">
            <div className="text-center mb-12">
              <h2 id="stats-heading" className="text-3xl font-bold text-[#0F172A] mb-2">Gadjah Mada Muda</h2>
              <p className="text-[#475569]">Awal dari langkah besar untuk meraih cita-cita</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "3,000+", label: "Kursus" },
                { value: "50,000+", label: "Mahasiswa" },
                { value: "40+", label: "Institusi" },
                { value: "10,000+", label: "Dosen" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 text-center border border-slate-200 shadow-sm" style={{ borderTop: "3px solid #F2A900" }}>
                  <div className="text-3xl font-bold text-[#0B3B60] mb-2">{stat.value}</div>
                  <div className="text-sm text-[#475569]">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Course Categories Section */}
          <section className="py-16 mb-16" aria-labelledby="categories-heading">
            <div className="flex items-center justify-between mb-6">
              <h2 id="categories-heading" className="text-2xl font-bold text-[#0F172A]">Kategori Kursus</h2>
              <Link href="/courses">
                <button className="inline-flex items-center gap-2 text-sm font-medium text-[#0B3B60] hover:text-[#0a2f4d]">
                  Buka semua
                  <List className="h-4 w-4" />
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: "Fakultas Biologi", count: "54" },
                { name: "Fakultas Ekonomika dan Bisnis", count: "95" },
                { name: "Fakultas Farmasi", count: "242" },
                { name: "Fakultas Filsafat", count: "113" },
              ].map((cat, idx) => (
                <Link key={idx} href="/courses" className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#0B3B60] hover:shadow-sm transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <BookOpen className="h-5 w-5 text-[#0B3B60]" />
                    </div>
                    <span className="font-medium text-[#0F172A]">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#475569] bg-slate-100 px-2 py-1 rounded-full">{cat.count}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-[#0B3B60] hover:text-[#0a2f4d]">
                Lihat semua kategori
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* About eLOK Section */}
          <section className="py-16 bg-white rounded-2xl shadow-sm border border-slate-200 mb-16" aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-2xl font-bold text-center text-[#0F172A] mb-12">Tentang eLOK</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Keunggulan eLOK", desc: "Mata kuliah khas UGM dapat diikuti oleh mahasiswa di seluruh nusantara", img: "/assets/keunggulan-elok.png" },
                { title: "Pendaftaran eLOK", desc: "Universitas dapat kerjasama dengan UGM untuk mengikuti mata kuliah eLOK", img: "/assets/pendaftaran-elok.png" },
                { title: "Credit Earning", desc: "Pengakuan kredit mata kuliah yang dapat diakui di universitas masing-masing", img: "/assets/credit-elok.png" },
                { title: "FAQ", desc: "Pertanyaan umum dan jawaban untuk membantu penggunaan eLOK", img: "/assets/faq-elok.png" },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-6">
                  <div className="mb-4">
                    <div className="w-12 h-12 mx-auto bg-blue-50 rounded-full flex items-center justify-center">
                      <img src={item.img} alt={item.title} className="w-6 h-6 object-contain" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
