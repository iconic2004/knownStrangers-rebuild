"use client";

import { useState } from "react";

export default function SignupForm({ name, setName, email, setEmail, setShowOTP }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }

    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email.");
      return;
    }

    setLoading(true);

    try {
      // Only the email matters here — the name is carried through and saved
      // on the user record once the code is verified.
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Could not send the code. Please try again.");
        return;
      }

      setShowOTP(true);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = `
    w-full
    rounded-[28px]
    border
    border-black/10
    bg-[#D7D7D7]
    px-5
    py-4
    text-black
    placeholder:text-black/20
    placeholder:text-[14px]
    outline-none
    transition-all
    duration-300
    focus:border-white/30
    focus:bg-white/10
    disabled:opacity-60
  `;

  return (
    <form onSubmit={handleSignup} className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-6">
      {/* Full Name */}

      <div>
        <label className="mb-2 block text-[14px] font-medium text-black/80">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
          disabled={loading}
          className={fieldClass}
        />
      </div>

      {/* Email */}

      <div>
        <label className="mb-2 block text-[14px] font-medium text-black/80">
          Email Address
        </label>

        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          disabled={loading}
          className={fieldClass}
        />
      </div>

      {error && (
        <p role="alert" className="px-2 text-[13px] text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="
          flex
          h-14
          items-center
          justify-center
          rounded-[28px]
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
        {loading ? (
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
            Sending OTP...
          </div>
        ) : (
          "Create Account"
        )}
      </button>
    </form>
  );
}
