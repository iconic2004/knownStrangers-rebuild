"use client";

import Image from "next/image";

export default function OrderProductCard({
  order,
}) {
  return (
    <div
      className="
        rounded-[28px]

        bg-white

        p-5

        shadow-[0_10px_35px_rgba(0,0,0,.04)]
      "
    >
      {/* Heading */}

      <h2
        className="
          text-[18px]
          font-semibold

          tracking-tight
        "
      >
        Product
      </h2>

      {/* Product */}

      <div className="mt-6 flex gap-5">

        {/* Image */}

        <div
          className="
            relative

            h-36
            w-28

            overflow-hidden

            rounded-[20px]

            bg-[#F3F3F3]
          "
        >
          <Image
            src={order.image}
            alt={order.name}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Info */}

        <div className="flex flex-1 flex-col justify-between">

          <div>

            <p
              className="
                text-[11px]

                uppercase

                tracking-[0.3em]

                text-black/45
              "
            >
              Known Strangers
            </p>

            <h3
              className="
                mt-2

                text-[22px]
                font-semibold

                tracking-tight
              "
            >
              {order.name}
            </h3>

          </div>

          {/* Attributes */}

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div>

              <p className="text-[11px] text-black/45">
                Size
              </p>

              <h4 className="mt-1 text-[15px] font-medium">
                {order.size}
              </h4>

            </div>

            <div>

              <p className="text-[11px] text-black/45">
                Color
              </p>

              <h4 className="mt-1 text-[15px] font-medium">
                {order.color}
              </h4>

            </div>

            <div>

              <p className="text-[11px] text-black/45">
                Quantity
              </p>

              <h4 className="mt-1 text-[15px] font-medium">
                {order.quantity || 1}
              </h4>

            </div>

            <div>

              <p className="text-[11px] text-black/45">
                SKU
              </p>

              <h4 className="mt-1 text-[15px] font-medium">
                {order.sku || "KS-2026"}
              </h4>

            </div>

          </div>

          {/* Price */}

          <div className="mt-8">

            <p className="text-[11px] text-black/45">
              Total Paid
            </p>

            <h2
              className="
                mt-1

                text-[26px]
                font-semibold

                tracking-tight
              "
            >
              ₹{order.price.toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

      </div>

    </div>
  );
}