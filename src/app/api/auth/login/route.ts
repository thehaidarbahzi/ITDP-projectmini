import { NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/auth/store";
import { verifyPassword } from "@/lib/auth/store";
import { setSessionCookie } from "@/lib/auth/session";


export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { usernameOrEmail?: string; password?: string };

    const input = String(body.usernameOrEmail ?? "").trim();
    const password = String(body.password ?? "");

    if (!input) return NextResponse.json({ error: "Username atau email wajib diisi." }, { status: 400 });
    if (!password) return NextResponse.json({ error: "Kata sandi wajib diisi." }, { status: 400 });

    const user = await findUserByEmail(input);
    if (!user) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 401 });
    }

    const valid = verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Kata sandi salah." }, { status: 401 });
    }

    await setSessionCookie(user.id);
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email }, redirect: "/" });
  } catch {
    return NextResponse.json({ error: "Terjadi kesalahan saat login." }, { status: 500 });
  }
}
