"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function CourseLearnPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-[130px] bg-neutral-50 dark:bg-neutral-900">
        <div className="container-main py-8">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
            Belajar Kursus
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-8">
            Proses belajar interaktif untuk kursus ini
          </p>
          <Link href="/" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Kembali ke Halaman Utama
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}