"use client";

import { MapPin } from "lucide-react";

export default function DeliveryAddress({
  address,
}) {
  if (!address) {
    return null;
  }

  return (
    <div
      className="
        rounded-[28px]

        bg-white

        p-5

        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
    >
      <div className="flex items-center gap-3">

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
          <MapPin size={18} />
        </div>

        <div>

          <h2 className="text-[18px] font-semibold tracking-tight">
            Delivery Address
          </h2>

          <p className="text-[12px] text-black/50">
            Shipping destination
          </p>

        </div>

      </div>

      <div className="mt-6 space-y-2">

        <h3 className="text-[16px] font-semibold">
          {address.name}
        </h3>

        <p className="text-[14px] text-black/60">
          {address.phone}
        </p>

        <p className="text-[14px] leading-7 text-black/70">
          {address.house}
          <br />
          {address.area}
          <br />
          {address.landmark && (
            <>
              {address.landmark}
              <br />
            </>
          )}
          {address.city}, {address.state}
          <br />
          {address.pincode}
          <br />
          {address.country}
        </p>

      </div>
    </div>
  );
}