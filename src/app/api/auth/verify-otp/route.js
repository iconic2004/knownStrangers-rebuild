import { NextResponse } from "next/server";
import { verifyOTP, isValidEmail, normalizeEmail } from "@/lib/otp";
import { findOrCreateUser, setSessionCookie } from "@/lib/auth";

const REASON_MESSAGES = {
  no_code: "No active code for this email. Request a new one.",
  expired: "That code has expired. Request a new one.",
  too_many_attempts: "Too many incorrect attempts. Request a new code.",
  invalid: "That code is not correct.",
};

export async function POST(req) {
  let email, otp, name;

  try {
    ({ email, otp, name } = await req.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  if (!isValidEmail(email) || !otp) {
    return NextResponse.json(
      { success: false, error: "Email and code are both required" },
      { status: 400 }
    );
  }

  const normalized = normalizeEmail(email);

  try {
    const result = await verifyOTP(normalized, otp);

    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          error: REASON_MESSAGES[result.reason] ?? "Could not verify that code.",
          attemptsLeft: result.attemptsLeft,
        },
        { status: 401 }
      );
    }

    // The code proved control of the inbox, so the address is confirmed.
    const cleanName = typeof name === "string" ? name.trim().slice(0, 80) : null;
    const user = await findOrCreateUser(normalized, cleanName || null);
    await setSessionCookie({ userId: user.id, email: user.email });

    return NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (error) {
    console.error("verify-otp failed:", error);
    return NextResponse.json(
      { success: false, error: "Could not sign you in. Please try again." },
      { status: 500 }
    );
  }
}
