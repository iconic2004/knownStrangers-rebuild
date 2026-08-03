"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function MenuItem({
  title,
  icon: Icon,
  href,
  danger = false,
  onClick,
}) {
  const content = (
    <div
      className="
        group
        flex
        items-center
        justify-between

        rounded-[28px]

        bg-white
        px-5
        py-2
        transition-all
        duration-300

        hover:bg-[#F8F8F8]
        hover:shadow-[0_8px_30px_rgba(0,0,0,.05)]
      "
    >
      {/* Left */}

      <div className="flex items-center gap-4">

        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center

            rounded-full

            bg-[#F3F3F3]
          "
        >
          <Icon
            size={20}
            strokeWidth={1.8}
            className={danger ? "text-red-500" : "text-black"}
          />
        </div>

        <span
          className={`
            text-[14px]
            font-medium
            tracking-tight

            ${
              danger
                ? "text-red-500"
                : "text-black"
            }
          `}
        >
          {title}
        </span>

      </div>

      {/* Right */}

      {!danger && (

        <ChevronRight
          size={18}
          strokeWidth={1.8}
          className="
            text-neutral-400

            transition-transform
            duration-300

            group-hover:translate-x-1
          "
        />

      )}

    </div>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="block w-full text-left"
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href}>
      {content}
    </Link>
  );
}