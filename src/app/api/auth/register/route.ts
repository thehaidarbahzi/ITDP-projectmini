import { NextResponse } from "next/server";
import { createUser } from "@/lib/auth/store";
import { setSessionCookie } from "@/lib/auth/session";


export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const password = String(body.password ?? "");

    if (!name) return NextResponse.json({ error: "Nama lengkap wajib diisi." }, { status: 400 });
    if (!email.includes("@")) return NextResponse.json({ error: "Email tidak valid." }, { status: 400 });
    if (password.length < 6) return NextResponse.json({ error: "Kata sandi minimal 6 karakter." }, { status: 400 });

    try {
      const user = await createUser({ name, email, password });
      await setSessionCookie(user.id);

      return NextResponse.json({ user, redirect: "/" });
    } catch (err) {
      if (err instanceof Error && err.message === "EMAIL_IN_USE") {
        return NextResponse.json({ error: "Email sudah terdaftar. Silakan login." }, { status: 409 });
      }
      throw err;
    }
  } catch {
    return NextResponse.json({ error: "Terjadi kesalahan saat mendaftar." }, { status: 500 });
  }
}
