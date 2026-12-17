import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  validateAdminLogin,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email || "");
    const password = String(body?.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!validateAdminLogin(email, password)) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const res = NextResponse.json({ success: true, email: email.toLowerCase() });
    res.cookies.set(getSessionCookieOptions().name, token, getSessionCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid login request." },
      { status: 400 }
    );
  }
}
