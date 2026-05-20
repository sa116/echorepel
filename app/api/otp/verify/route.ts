import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

function parseToken(token: string): { phone: string; otp: string; exp: number } | null {
  const dot = token.lastIndexOf(".");
  if (dot < 0) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto
    .createHmac("sha256", process.env.OTP_SECRET!)
    .update(encoded)
    .digest("base64url");
  try {
    const a = Buffer.from(expected, "base64url");
    const b = Buffer.from(sig, "base64url");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function signVerified(phone: string): string {
  const encoded = Buffer.from(
    JSON.stringify({ phone, exp: Date.now() + 10 * 60 * 1000 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", process.env.OTP_SECRET!)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export async function POST(req: NextRequest) {
  const { phone, code } = await req.json();

  const tokenCookie = req.cookies.get("otp_token");
  if (!tokenCookie) {
    return NextResponse.json({ error: "OTP session expired. Please resend." }, { status: 400 });
  }

  const payload = parseToken(tokenCookie.value);
  if (!payload || Date.now() > payload.exp || payload.phone !== phone || payload.otp !== code) {
    return NextResponse.json({ error: "Incorrect or expired OTP. Please try again." }, { status: 400 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set("otp_verified", signVerified(phone), {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 10 * 60,
    path: "/",
  });
  res.cookies.delete("otp_token");
  return res;
}
