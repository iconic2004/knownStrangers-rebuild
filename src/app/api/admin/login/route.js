import { NextResponse } from "next/server";
import crypto from "crypto";
import { setAdminCookie } from "@/lib/auth";

export async function POST(req) {
  let password;

  try {
    ({ password } = await req.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    console.error("ADMIN_PASSWORD is not set");
    return NextResponse.json(
      { success: false, error: "Admin login is not configured" },
      { status: 500 }
    );
  }

  // Constant-time compare so response timing does not reveal how much of
  // the password was correct. Hash both sides first: timingSafeEqual throws
  // on length mismatch, which would itself leak the password's length.
  const submitted = crypto.createHash("sha256").update(String(password ?? "")).digest();
  const target = crypto.createHash("sha256").update(expected).digest();

  if (!crypto.timingSafeEqual(submitted, target)) {
    return NextResponse.json(
      { success: false, error: "Invalid admin password" },
      { status: 401 }
    );
  }

  await setAdminCookie();
  return NextResponse.json({ success: true });
}
