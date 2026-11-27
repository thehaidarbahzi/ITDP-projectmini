"use client";

import { useRouter } from "next/navigation";
import { LogoutButton } from "@/components/auth/LogoutButton";

export default function LogoutPage() {
  return (
    <div className="min-h-screen bg-[#e9e6e3] flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-[#0d0d0d] rounded-2xl overflow-hidden shadow-2xl p-10">
        <div className="flex flex-col items-center justify-center space-y-6">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">eLOK</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-6">
            Anda telah keluar dari eLOK.
          </p>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}