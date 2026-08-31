import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

let client = null;
function getClient() {
  if (!apiKey) throw new Error("Missing RESEND_API_KEY. Set it in .env.local");
  if (!client) client = new Resend(apiKey);
  return client;
}

export async function sendOTPEmail(to, otp, expiresInMinutes = 10) {
  const { data, error } = await getClient().emails.send({
    from,
    to,
    subject: `${otp} is your Known Strangers login code`,
    html: otpEmailHtml(otp, expiresInMinutes),
    text: `Your Known Strangers login code is ${otp}. It expires in ${expiresInMinutes} minutes. If you didn't request this, you can ignore this email.`,
  });

  if (error) {
    // Resend's sandbox rejects any recipient other than the account owner
    // until a domain is verified. Surface that clearly — it is the single
    // most likely failure while knownstrangers.in is unverified.
    const message = error.message || JSON.stringify(error);
    throw new Error(`Resend: ${message}`);
  }

  return data;
}

function otpEmailHtml(otp, minutes) {
  // Inline styles only, and a table-free layout kept deliberately simple:
  // email clients strip <style> blocks and disagree about flexbox.
  return `
<div style="margin:0;padding:32px 16px;background:#efefef;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:440px;margin:0 auto;background:#ffffff;border-radius:16px;padding:36px 32px;">
    <p style="margin:0 0 6px;font-size:13px;letter-spacing:0.14em;text-transform:uppercase;color:#8a8a8a;">Known Strangers</p>
    <h1 style="margin:0 0 20px;font-size:21px;line-height:1.35;color:#111111;font-weight:600;">Your login code</h1>
    <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#444444;">Enter this code to sign in. It expires in ${minutes} minutes.</p>
    <div style="margin:0 0 26px;padding:18px;background:#f4f4f4;border-radius:12px;text-align:center;font-size:30px;font-weight:600;letter-spacing:0.32em;color:#111111;">${otp}</div>
    <p style="margin:0;font-size:13px;line-height:1.6;color:#8a8a8a;">Didn't request this? You can safely ignore this email — no one can sign in without the code.</p>
  </div>
</div>`.trim();
}
