"use client";

import { useEffect, useRef, useState } from "react";

export default function OTPInput({
    email,
    onVerify,
    onResend,
}) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(30);

    const inputsRef = useRef([]);

    // Handle Input
    const handleChange = (value, index) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    // Handle Backspace
    const handleKeyDown = (e, index) => {
        if (
            e.key === "Backspace" &&
            otp[index] === "" &&
            index > 0
        ) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    // Paste OTP
    const handlePaste = (e) => {
        e.preventDefault();

        const pasted = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        if (!pasted) return;

        const values = pasted.split("");

        const newOtp = [...otp];

        values.forEach((digit, index) => {
            newOtp[index] = digit;
        });

        setOtp(newOtp);

        const last = Math.min(values.length, 5);

        inputsRef.current[last]?.focus();
    };

    // Verify
    const handleVerify = async () => {
        const code = otp.join("");

        if (code.length !== 6) {
            alert("Please enter complete OTP.");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);

            if (onVerify) {
                onVerify(code);
            }
        }, 1200);
    };

    // Resend Timer
    useEffect(() => {
        if (timer === 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    return (
        <div className="mt-6 sm:mt-8">

            <p className="mb-6 text-center text-sm text-black/60 sm:mb-8">
                We&apos;ve sent a verification code to
                <br />
                <span className="font-medium text-black">
                    {email}
                </span>
            </p>

            {/* OTP */}

            <div
                onPaste={handlePaste}
                className="flex justify-center gap-2 sm:gap-3"
            >
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => (inputsRef.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) =>
                            handleChange(e.target.value, index)
                        }
                        onKeyDown={(e) =>
                            handleKeyDown(e, index)
                        }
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
              sm:h-14
              sm:w-14
              sm:text-xl
            "
                    />
                ))}
            </div>

            {/* Verify */}

            <button
                onClick={handleVerify}
                disabled={loading}
                className="
          mt-8
          h-14
          w-full
          rounded-[14px]
          bg-white
          text-black
          font-semibold
          transition-all
          duration-300
          hover:scale-[1.02]
          active:scale-95
        "
            >
                {loading ? "Verifying..." : "Verify OTP"}
            </button>

            {/* Resend */}

            <div className="mt-6 text-center">

                {timer > 0 ? (
                    <p className="text-black/50 text-sm">
                        Resend OTP in {timer}s
                    </p>
                ) : (
                    <button
                        onClick={onResend}
                        className="text-black underline text-[12px]"
                    >
                        Resend OTP
                    </button>
                )}

            </div>

        </div>
    );
}