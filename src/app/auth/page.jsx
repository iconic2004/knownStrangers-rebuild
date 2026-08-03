"use client";

import AuthCard from "@/components/auth/AuthCard";

export default function AuthPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#EFEFEF] px-3 py-4 sm:px-5 sm:py-8 md:py-10">

      {/* Background Grid */}

      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Blur Glow 1 */}

      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-white/10 blur-[160px]" />

      {/* Blur Glow 2 */}

      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-white/10 blur-[160px]" />

      {/* Blur Glow 3 */}

      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[150px]" />

      {/* Card */}

      <div className="relative z-10 w-full max-w-[min(100%,420px)]">

        <AuthCard />

      </div>

      {/* Bottom Text */}

      <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-center sm:bottom-6">

        <p className="text-[10px] tracking-[0.35em] text-white/30 uppercase sm:text-xs">
          Known Strangers
        </p>

      </div>

    </div>
  );
}