"use client";

import Image from "next/image";

export default function StoryButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex items-center justify-center"
    >
      {/* Gradient Ring */}
      <div className="absolute h-11 w-11 rounded-full bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-400 ks-pulse" />

      {/* Inner Circle */}
      <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white shadow-md transition duration-300 group-hover:scale-95">
        <Image
          src="/stories/profile.png" 
          alt="Known Strangers"
          fill
          className="object-cover"
        />
      </div>
    </button>
  );
}