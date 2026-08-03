"use client";

import Link from "next/link";
import { Package } from "lucide-react";

export default function EmptyOrders() {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-center

        rounded-[32px]

        bg-white

        px-6
        py-16

        text-center

        shadow-[0_10px_40px_rgba(0,0,0,.04)]
      "
    >
      {/* Icon */}

      <div
        className="
          flex
          h-24
          w-24
          items-center
          justify-center

          rounded-full

          bg-[#F4F4F4]
        "
      >
        <Package
          size={40}
          strokeWidth={1.8}
        />
      </div>

      {/* Heading */}

      <h2
        className="
          mt-8

          text-[26px]
          font-semibold

          tracking-tight
        "
      >
        No Orders Yet
      </h2>

      {/* Description */}

      <p
        className="
          mt-3

          max-w-[320px]

          text-[14px]
          leading-7

          text-black/55
        "
      >
        Looks like you haven't placed your first order yet.
        Explore our latest collection and discover your next
        favourite piece.
      </p>

      {/* CTA */}

      <Link
        href="/collection"
        className="
          mt-10

          inline-flex
          items-center
          justify-center

          rounded-full

          bg-black

          px-8
          py-3.5

          text-[14px]
          font-medium

          text-white

          transition-all
          duration-300

          hover:scale-[0.98]
          active:scale-95
        "
      >
        Explore Collection
      </Link>
    </div>
  );
}