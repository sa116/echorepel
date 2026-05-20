import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function signToken(payload: object): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", process.env.OTP_SECRET!)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export async function POST(req: NextRequest) {
  const { phone } = await req.json();

  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
  }

  const otp = generateOtp();
  const token = signToken({ phone, otp, exp: Date.now() + 5 * 60 * 1000 });

  // DEV: log OTP so you can test the full flow even if SMS doesn't arrive
  console.log(`[OTP] Phone: ${phone} | OTP: ${otp}`);

  const otpId = process.env.FAST2SMS_OTP_ID;

  let smsSent = false;

  if (otpId) {
    // Use Fast2SMS dedicated OTP endpoint (DLT-approved template)
    const smsRes = await fetch("https://www.fast2sms.com/dev/otp/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "authorization": process.env.FAST2SMS_API_KEY!,
      },
      body: JSON.stringify({
        mobile: phone,
        otp_id: otpId,
        otp,
        otp_expiry: 5,
        otp_length: 6,
      }),
    });
    const smsData = await smsRes.json().catch(() => ({}));
    if (smsRes.ok && smsData.return !== false) {
      smsSent = true;
    } else {
      console.error("[OTP] Fast2SMS OTP endpoint error:", smsData);
    }
  } else {
    // Fallback: Quick SMS route (may be filtered by carriers)
    const url = new URL("https://www.fast2sms.com/dev/bulkV2");
    url.searchParams.set("authorization", process.env.FAST2SMS_API_KEY!);
    url.searchParams.set("route", "q");
    url.searchParams.set("message", `Your Drawspire OTP is ${otp}. Valid 5 mins. Do not share.`);
    url.searchParams.set("numbers", phone);
    url.searchParams.set("flash", "0");
    const smsRes = await fetch(url.toString());
    const smsData = await smsRes.json().catch(() => ({}));
    if (smsRes.ok && smsData.return !== false) {
      smsSent = true;
    } else {
      console.error("[OTP] Fast2SMS Quick SMS error:", smsData);
    }
  }

  if (!smsSent) {
    return NextResponse.json({ error: "Failed to send OTP. Please try again." }, { status: 500 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set("otp_token", token, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 5 * 60,
    path: "/",
  });
  return res;
}
