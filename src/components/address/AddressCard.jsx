"use client";

import { Pencil, Trash2, Check } from "lucide-react";

export default function AddressCard({
  address,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="
        rounded-[28px]
        bg-white
        p-6

        shadow-[0_10px_40px_rgba(0,0,0,.04)]
      "
    >
      {/* Top */}

      <div className="flex items-start justify-between">

        <div>

          <div className="flex items-center gap-2">

            <span
              className="
                rounded-full

                bg-black

                px-3
                py-1

                text-[11px]
                font-medium

                text-white
              "
            >
              {address.type}
            </span>

            {address.default && (

              <span
                className="
                  flex
                  items-center
                  gap-1

                  rounded-full

                  bg-[#F2F2F2]

                  px-3
                  py-1

                  text-[11px]
                  font-medium
                "
              >
                <Check size={12} />

                Default

              </span>

            )}

          </div>

          <h3
            className="
              mt-5

              text-[18px]
              font-semibold

              tracking-tight
            "
          >
            {address.name}
          </h3>

          <p className="mt-1 text-[13px] text-black/60">
            {address.phone}
          </p>

        </div>

        {/* Actions */}

        <div className="flex items-center gap-2">

          <button
            onClick={() => onEdit(address)}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-[#F5F5F5]

              transition

              hover:bg-[#ECECEC]
            "
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(address.id)}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-red-50

              text-red-500

              transition

              hover:bg-red-100
            "
          >
            <Trash2 size={17} />
          </button>

        </div>

      </div>

      {/* Address */}

      <div className="mt-6 space-y-1">

        <p className="text-[13px] leading-6 text-black/75">
          {address.house}
        </p>

        <p className="text-[13px] leading-6 text-black/75">
          {address.area}
        </p>

        {address.landmark && (
          <p className="text-[13px] leading-6 text-black/75">
            {address.landmark}
          </p>
        )}

        <p className="text-[13px] leading-6 text-black/75">
          {address.city},{" "}
          {address.state} - {address.pincode}
        </p>

        <p className="text-[13px] leading-6 text-black/75">
          {address.country}
        </p>

      </div>

    </div>
  );
}