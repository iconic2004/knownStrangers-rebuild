"use client";

import { X } from "lucide-react";
import AddressForm from "./AddressForm";

export default function AddressDrawer({
  open,
  onClose,
  onSave,
  initialData,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999]">

      {/* Backdrop */}

      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/30"
      />

      {/* Floating Close Button */}

      <button
        onClick={onClose}
        className="
          absolute
          bottom-[calc(88vh+16px)]
          left-1/2
          -translate-x-1/2

          flex
          h-11
          w-11
          items-center
          justify-center

          rounded-full

          border
          border-neutral-200

          bg-white

          shadow-xl

          z-[10000]
        "
      >
        <X size={18} />
      </button>

      {/* Bottom Sheet */}

      <div
        className="
          absolute
          bottom-0
          left-0
          right-0

          h-[88vh]

          rounded-t-[28px]

          bg-white

          overflow-hidden

          flex
          flex-col
        "
      >

        {/* Header */}

        <div className="border-b border-neutral-200 px-5 py-5">

          <h2 className="text-[17px] font-semibold tracking-tight">
            {initialData ? "Edit Address" : "Add Address"}
          </h2>

          <p className="mt-1 text-[12px] text-neutral-500">
            Save your delivery address for faster checkout.
          </p>

        </div>

        {/* Form */}

        <div className="flex-1 overflow-y-auto px-5 py-6">

          <AddressForm
            initialData={initialData}
            onSave={(data) => {
              onSave(data);
              onClose();
            }}
          />

        </div>

      </div>

    </div>
  );
}