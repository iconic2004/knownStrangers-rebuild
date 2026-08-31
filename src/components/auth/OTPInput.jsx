"use client";

import { useEffect, useRef, useState } from "react";

const RESEND_SECONDS = 30;

export default function OTPInput({ email, name, onVerify, onResend }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [timer, setTimer] = useState(RESEND_SECONDS);

  const inputsRef = useRef([]);

  // Focus the first box on mount so the code can be typed straight away.
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    if (error) setError("");

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === "Enter") submit(otp.join(""));
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;

    const newOtp = [...otp];
    pasted.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });
    setOtp(newOtp);

    inputsRef.current[Math.min(pasted.length, 5)]?.focus();

    // A full pasted code is almost certainly meant to be submitted.
    if (pasted.length === 6) submit(pasted);
  };

  const submit = async (code) => {
    if (loading) return;
    setError("");
    setNotice("");

    if (code.length !== 6) {
      setError("Enter all six digits.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: code, name }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Could not verify that code.");
        setOtp(["", "", "", "", "", ""]);
        inputsRef.current[0]?.focus();
        return;
      }

      onVerify?.(data.user);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resending || timer > 0) return;
    setError("");
    setNotice("");
    setResending(true);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Could not resend the code.");
        return;
      }

      setOtp(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
      setNotice("A new code is on its way.");
      setTimer(RESEND_SECONDS);
      onResend?.();
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setResending(false);
    }
  };

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="mt-6 sm:mt-8">
      <p className="mb-6 text-center text-sm text-black/60 sm:mb-8">
        We&apos;ve sent a verification code to
        <br />
        <span className="font-medium text-black">{email}</span>
      </p>

      <div onPaste={handlePaste} className="flex justify-center gap-2 sm:gap-3">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            disabled={loading}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="
              h-12
              w-12
              rounded-2xl
              border
              border-black/60
              bg-black/5
              text-center
              text-lg
              font-semibold
              text-gray-900
              outline-none
              transition-all
              duration-300
              focus:border-black/40
              focus:bg-white/5
              disabled:opacity-60
              sm:h-14
              sm:w-14
              sm:text-xl
            "
          />
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-center text-[13px] text-red-600">
          {error}
        </p>
      )}

      {notice && !error && (
        <p className="mt-4 text-center text-[13px] text-green-700">{notice}</p>
      )}

      <button
        onClick={() => submit(otp.join(""))}
        disabled={loading}
        className="
          mt-8
          h-14
          w-full
          rounded-[14px]
          bg-white
          font-semibold
          text-black
          transition-all
          duration-300
          hover:scale-[1.02]
          active:scale-95
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

      <div className="mt-6 text-center">
        {timer > 0 ? (
          <p className="text-sm text-black/50">Resend OTP in {timer}s</p>
        ) : (
          <button
            onClick={handleResend}
            disabled={resending}
            className="text-[12px] text-black underline disabled:opacity-50"
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        )}
      </div>
    </div>
  );
}
