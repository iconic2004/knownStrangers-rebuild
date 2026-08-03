"use client";

import { CreditCard } from "lucide-react";

export default function PaymentInfo({
  payment,
}) {
  if (!payment) return null;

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
          <CreditCard size={18} />
        </div>

        <div>

          <h2 className="text-[18px] font-semibold">
            Payment
          </h2>

          <p className="text-[12px] text-black/50">
            Transaction Details
          </p>

        </div>

      </div>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between">

          <span className="text-black/50">
            Method
          </span>

          <span className="font-medium">
            {payment.method}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-black/50">
            Status
          </span>

          <span className="text-green-600 font-medium">
            {payment.status}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-black/50">
            Transaction ID
          </span>

          <span className="font-medium">
            {payment.transactionId}
          </span>

        </div>

      </div>

    </div>
  );
}