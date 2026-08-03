"use client";

export default function ToggleTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex w-full rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-md">
      <button
        onClick={() => setActiveTab("login")}
        className={`flex-1 rounded-xl px-1 py-2.5 text-[12px] font-semibold tracking-tight transition-all duration-300 sm:px-2 sm:py-3 sm:text-[14px] ${
          activeTab === "login"
            ? "bg-white text-black shadow-lg"
            : "text-black hover:bg-white/10"
        }`}
      >
        Login
      </button>

      <button
        onClick={() => setActiveTab("signup")}
        className={`flex-1 rounded-xl px-1 py-2.5 text-[12px] font-semibold tracking-tight transition-all duration-300 sm:px-2 sm:py-3 sm:text-[14px] ${
          activeTab === "signup"
            ? "bg-white text-black shadow-lg"
            : "text-black hover:bg-white/10"
        }`}
      >
        Create Account
      </button>
    </div>
  );
}