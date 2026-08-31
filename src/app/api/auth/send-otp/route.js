import { NextResponse } from "next/server";
import { createOTP, isRateLimited, isValidEmail, normalizeEmail } from "@/lib/otp";
import { sendOTPEmail } from "@/lib/mail";

export async function POST(req) {
  let email;

  try {
    ({ email } = await req.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { success: false, error: "Enter a valid email address" },
      { status: 400 }
    );
  }

  const normalized = normalizeEmail(email);

  try {
    if (await isRateLimited(normalized)) {
      return NextResponse.json(
        { success: false, error: "Too many codes requested. Try again in a few minutes." },
        { status: 429 }
      );
    }

    const { otp, expiresInMinutes } = await createOTP(normalized);
    await sendOTPEmail(normalized, otp, expiresInMinutes);

    return NextResponse.json({ success: true, expiresInMinutes });
  } catch (error) {
    console.error("send-otp failed:", error);

    // Resend's sandbox refuses any recipient but the account owner until a
    // domain is verified. Say so plainly in development — otherwise this
    // looks like a generic server fault and costs an hour of debugging.
    const isSandboxBlock =
      error.message?.includes("testing emails") ||
      error.message?.includes("not verified");

    if (isSandboxBlock && process.env.NODE_ENV !== "production") {
      return NextResponse.json(
        {
          success: false,
          error:
            "Resend sandbox: emails can only go to the Resend account owner " +
            "until knownstrangers.in is verified. Use DEV_OTP_TEST_EMAIL to test.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Could not send the code. Please try again." },
      { status: 500 }
    );
  }
}
