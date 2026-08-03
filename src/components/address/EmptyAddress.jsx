"use client";

import { MapPinPlus } from "lucide-react";

export default function EmptyAddress({
  onAdd,
}) {
  return (
    <div
      className="
        flex
        flex-col
        items-center

        rounded-[28px]

        bg-white

        px-6
        py-14

        text-center
      "
    >
      <div
        className="
          flex
          h-20
          w-20
          items-center
          justify-center

          rounded-full

          bg-[#F5F5F5]
        "
      >
        <MapPinPlus
          size={34}
          strokeWidth={1.8}
        />
      </div>

      <h2
        className="
          mt-6

          text-[22px]
          font-semibold
          tracking-tight
        "
      >
        No Saved Address
      </h2>

      <p
        className="
          mt-3

          max-w-[280px]

          text-[13px]
          leading-6

          text-black/55
        "
      >
        Save your delivery addresses
        for faster checkout.
      </p>

      <button
        onClick={onAdd}
        className="
          mt-8

          h-12

          rounded-full

          bg-black

          px-8

          text-[13px]
          font-medium

          text-white

          transition-all
          duration-300

          hover:scale-[0.98]
        "
      >
        Add Address
      </button>

    </div>
  );
}