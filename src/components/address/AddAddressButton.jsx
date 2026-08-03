"use client";

import { Plus } from "lucide-react";

export default function AddAddressButton({
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="
        flex
        w-full
        items-center
        justify-center
        gap-2

        rounded-full

        border
        border-dashed
        border-black/15

        bg-white

        py-4

        text-[14px]
        font-medium

        transition-all
        duration-300

        hover:border-black
      "
    >
      <Plus size={18} />

      Add New Address

    </button>
  );
}