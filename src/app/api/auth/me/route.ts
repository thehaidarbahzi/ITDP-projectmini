import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth/session";
import { findUserById, toPublicUser } from "@/lib/auth/store";


export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ user: null });

  const user = await findUserById(session.userId);
  if (!user) return NextResponse.json({ user: null });

  return NextResponse.json({ user: toPublicUser(user) });
}
