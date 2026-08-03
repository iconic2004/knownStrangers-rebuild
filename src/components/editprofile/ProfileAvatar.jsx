"use client";

import Image from "next/image";
import { Camera } from "lucide-react";

export default function ProfileAvatar({
  avatar,
}) {
  

  return (
    <div className="flex flex-col items-center">

      {/* Avatar */}

      <div
        className="
          relative

          h-32
          w-32

          overflow-hidden

          rounded-full

          border-4
          border-white

          bg-[#F3F3F3]

          shadow-[0_15px_40px_rgba(0,0,0,.08)]
        "
      >

        <Image
          src={avatar}
          alt="Profile Avatar"
          fill
          priority
          className="object-cover"
        />

      </div>

      {/* Upload Button */}

      <button
        type="button"
        className="
          mt-5

          inline-flex
          items-center
          gap-2

          rounded-full

          bg-black

          px-5
          py-3

          text-[13px]
          font-medium

          text-white

          transition-all
          duration-300

          hover:scale-[0.98]
          active:scale-95
        "
      >
        <Camera size={16} />

        Change Avatar
      </button>

      <p
        className="
          mt-3

          text-[12px]

          text-neutral-500
        "
      >
        Avatar changes automatically
        <br />
        when you update your gender.
      </p>

    </div>
  );
}