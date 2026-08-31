"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ToggleTabs from "./ToggleTabs";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import OTPInput from "./OTPInput";
import useNotificationStore from "@/components/notification/notificationStore";

export default function AuthCard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("login");
  const [showOTP, setShowOTP] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const { showNotification } = useNotificationStore();

  // Called once verify-otp has succeeded and the session cookie is set.
  const handleVerify = () => {
    showNotification({ type: "welcome" });

    setTimeout(() => {
      // refresh() so server components re-render with the new session
      // before the account page reads it.
      router.refresh();
      router.push("/account");
    }, 1800);
  };

  return (
    <div
      className="
                  relative
                  mx-auto
                  w-full
                  max-w-[calc(100vw-1.5rem)]
                  rounded-[24px]
                  border border-white/10
                  bg-white/5
                  backdrop-blur-2xl
                  shadow-2xl
                  overflow-hidden
                  sm:max-w-[380px]
                  md:max-w-[420px]
                "
    >

      {/* Glow */}

      <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-white/10 blur-[100px]" />

      <div className="absolute -right-24 -bottom-24 h-56 w-56 rounded-full bg-white/10 blur-[100px]" />

      {/* Card */}

      <div className="relative z-10 px-4 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4">
        {/* Logo */}

        <div className="mb-3 flex flex-col items-center gap-1 sm:mb-4">

          <img
            src="/images/Black-logo-png.png"
            alt="Known Strangers"
            className="block h-8 w-auto object-contain sm:h-9"
          />
          <p className="text-center text-xs text-black/60 sm:text-sm">
            Welcome back.
          </p>

        </div>

        {/* Toggle */}

        {!showOTP && (
          <ToggleTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Forms */}

        {!showOTP ? (
          activeTab === "login" ? (
            <LoginForm
              email={email}
              setEmail={setEmail}
              setShowOTP={setShowOTP}
            />
          ) : (
            <SignupForm
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              setShowOTP={setShowOTP}
            />
          )
        ) : (
          <>
            <OTPInput
              email={email}
              name={activeTab === "signup" ? name : null}
              onVerify={handleVerify}
            />

            <button
              onClick={() => setShowOTP(false)}
              className="mt-4 w-full text-center text-[12px] text-black/50 underline"
            >
              Use a different email
            </button>
          </>
        )}
      </div>
    </div>
  );
}
