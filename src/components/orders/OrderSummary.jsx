"use client";

export default function OrderSummary({
  order,
}) {
  const delivery = order.delivery ?? 0;

  const subtotal = order.price;

  const total = subtotal + delivery;

  return (
    <div
      className="
        rounded-[28px]

        bg-white

        p-5

        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
    >
      <h2
        className="
          text-[18px]
          font-semibold

          tracking-tight
        "
      >
        Order Summary
      </h2>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between">

          <span className="text-black/55">
            Subtotal
          </span>

          <span>
            ₹{subtotal.toLocaleString("en-IN")}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-black/55">
            Delivery
          </span>

          <span>
            {delivery === 0
              ? "FREE"
              : `₹${delivery}`}
          </span>

        </div>

        <hr className="border-black/10" />

        <div className="flex justify-between">

          <span className="text-[17px] font-semibold">
            Total
          </span>

          <span className="text-[20px] font-semibold">
            ₹{total.toLocaleString("en-IN")}
          </span>

        </div>

      </div>

    </div>
  );
}