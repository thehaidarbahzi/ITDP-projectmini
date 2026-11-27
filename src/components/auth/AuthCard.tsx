"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface FormErrors {
  usernameOrEmail?: string;
  email?: string;
  password?: string;
  name?: string;
}

export function LoginForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const usernameOrEmail = String(formData.get("usernameOrEmail")).trim();
    const password = String(formData.get("password")).trim();

    const nextErrors: FormErrors = {};
    if (!usernameOrEmail) nextErrors.usernameOrEmail = "Username atau email wajib diisi.";
    if (!password) nextErrors.password = "Kata sandi wajib diisi.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });

      const data = await response.json();
      if (response.ok) {
        router.replace("/account");
      } else {
        setErrors(data.errors || {});
      }
    } catch {
      setErrors({ password: "Gagal terhubung ke server." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl w-full max-w-md mx-auto space-y-4">
      <div className="space-y-3">
        <label htmlFor="usernameOrEmail" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Username atau Email
        </label>
        <Input
          id="usernameOrEmail"
          name="usernameOrEmail"
          type="text"
          placeholder="Username atau Email"
          className="w-full"
        />
        {errors.usernameOrEmail && (
          <p className="text-red-600 text-sm mt-1" role="alert">
            {errors.usernameOrEmail}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <label htmlFor="password" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Kata Sandi
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Kata sandi"
          className="w-full"
        />
        {errors.password && (
          <p className="text-red-600 text-sm mt-1" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full bg-blue-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-800 dark:hover:bg-blue-700 transition-colors"
        isLoading={loading}
        disabled={loading}
      >
        Masuk
      </Button>

      <div className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-4">
        <a href="/auth/register" className="text-[#0B3B60] font-semibold hover:underline">
          Belum punya akun? Daftar Sekarang
        </a>
      </div>
    </form>
  );
}

export function RegisterForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password")).trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "Nama lengkap wajib diisi.";
    if (!email.includes("@")) nextErrors.email = "Email tidak valid.";
    if (password.length < 6) nextErrors.password = "Kata sandi minimal 6 karakter.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        router.replace("/account");
      } else {
        setErrors(data.errors || {});
      }
    } catch {
      setErrors({ email: "Gagal terhubung ke server." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl w-full max-w-md mx-auto space-y-4">
      <div className="space-y-3">
        <label htmlFor="name" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Nama Lengkap
        </label>
        <Input id="name" name="name" type="text" placeholder="Nama Lengkap" className="w-full" />
        {errors.name && (
          <p className="text-red-600 text-sm mt-1" role="alert">{errors.name}</p>
        )}
      </div>

      <div className="space-y-3">
        <label htmlFor="email" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Email
        </label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" className="w-full" />
        {errors.email && (
          <p className="text-red-600 text-sm mt-1" role="alert">{errors.email}</p>
        )}
      </div>

      <div className="space-y-3">
        <label htmlFor="password" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Kata Sandi
        </label>
        <Input id="password" name="password" type="password" placeholder="Kata sandi" className="w-full" />
        {errors.password && (
          <p className="text-red-600 text-sm mt-1" role="alert">{errors.password}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full bg-blue-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-800 dark:hover:bg-blue-700 transition-colors"
        isLoading={loading}
        disabled={loading}
      >
        Daftar Sekarang
      </Button>

    </form>
  );
}
