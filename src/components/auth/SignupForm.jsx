"use client";

import { useState } from "react";

export default function SignupForm({
  name,
  setName,
  email,
  setEmail,
  showOTP,
  setShowOTP,
}) {
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your full name.");
      return;
    }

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

    // Temporary fake loading
    setTimeout(() => {
      setLoading(false);
      setShowOTP(true);
    }, 1200);

    /*
      Backend Later

      await fetch("/api/auth/send-otp",{
        method:"POST",
        body:JSON.stringify({
          name,
          email,
          type:"signup"
        })
      })

      if(success){
        setShowOTP(true)
      }
    */
  };

  return (
    <form
      onSubmit={handleSignup}
      className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-6"
    >
      {/* Full Name */}

      <div>
        <label className="mb-2 block text-[14px] font-medium text-black/80">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
            placeholder:text-[14px]
            outline-none
            transition-all
            duration-300
            focus:border-white/30
            focus:bg-white/10
          "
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
             placeholder:text-[14px]
            outline-none
            transition-all
            duration-300
            focus:border-white/30
            focus:bg-white/10
          "
        />
      </div>

      {/* Button */}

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