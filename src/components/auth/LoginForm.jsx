"use client";

import { useState } from "react";

export default function LoginForm({
  email,
  setEmail,
  showOTP,
  setShowOTP,
}) {
  const [loading, setLoading] = useState(false);

  const handleGetOTP = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    setLoading(true);

    // Fake Loading
    setTimeout(() => {
      setLoading(false);
      setShowOTP(true);
    }, 1200);

    /*
      Backend Integration Later

      await fetch("/api/auth/send-otp",{
          method:"POST",
          body:JSON.stringify({email})
      })

      if(success){
          setShowOTP(true)
      }
    */
  };

  return (
    <form
      onSubmit={handleGetOTP}
      className="mt-6 flex flex-col gap-2 sm:mt-8"
    >
      <div>
        <label className="mb-2 block text-[14px] font-medium text-black/80">
          Enter your email
        </label>

        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            w-full
            rounded-[28px]
            border
            border-black/10
            bg-[#D7D7D7]
            px-5
            py-4
            text-black
            placeholder:text-black/20
            placeholder:text-[13px]
            outline-none
            transition-all
            duration-300
            focus:border-white/30
            focus:bg-white/10
          "
        />
      </div>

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
          "Get OTP"
        )}
      </button>
    </form>
  );
}