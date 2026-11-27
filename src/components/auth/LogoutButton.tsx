"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/auth/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="text-blue-600 hover:underline text-sm"
    >
      Keluar
    </button>
  );
}