"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";

export default function ProfileCard() {
  // Temporary user (Later Supabase / Clerk)
  const user = {
    name: "Sahil Chavan",
    email: "sahil@example.com",
    avatar: "/images/profile/avatar.jpg",
  };

  return (
    <div
      className="
        rounded-[28px]
        bg-white
        p-6

        shadow-[0_10px_40px_rgba(0,0,0,.05)]
      "
    >
      <div className="flex flex-col items-center">

        {/* Avatar */}

        <div
          className="
            relative
            h-24
            w-24
            overflow-hidden
            rounded-full

            bg-[#ECECE8]
          "
        >
          <Image
            src={user.avatar}
            alt={user.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Name */}

        <h2
          className="
            mt-5

            text-[22px]
            font-semibold
            tracking-tight
          "
        >
          {user.name}
        </h2>

        {/* Email */}

        <p
          className="
            mt-1

            text-[13px]
            text-neutral-500
          "
        >
          {user.email}
        </p>

        {/* Edit Button */}

        <Link
          href="/account/edit"
          className="
            mt-6

            inline-flex
            items-center
            gap-2

            rounded-full

            border-[1px] border-black/30

            px-5
            py-3

            text-[13px]
            font-medium

            text-black

            transition-transform
            duration-300

            hover:scale-[0.98]
            active:scale-95
          "
        >
          <Pencil size={15} />

          Edit Profile
        </Link>

      </div>
    </div>
  );
}