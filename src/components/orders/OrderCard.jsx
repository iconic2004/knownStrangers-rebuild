"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderCard({ order }) {
  return (
    <Link
      href={`/account/orders/${order.id}`}
      className="
        group
        block

        rounded-[28px]

        bg-white

        p-5

        shadow-[0_10px_35px_rgba(0,0,0,.04)]

        transition-all
        duration-300

        hover:-translate-y-1
        hover:shadow-[0_18px_45px_rgba(0,0,0,.08)]
      "
    >
      <div className="flex gap-4">

        {/* Product Image */}

        <div className="relative h-28 w-24 overflow-hidden rounded-2xl bg-[#F3F3F3]">

          <Image
            src={order.image}
            alt={order.name}
            fill
            className="object-cover"
          />

        </div>

        {/* Content */}

        <div className="flex flex-1 flex-col justify-between">

          {/* Top */}

          <div>

            <div className="flex items-center justify-between">

              <p className="text-[11px] tracking-[0.25em] text-black/45 uppercase">
                #{order.id}
              </p>

              <OrderStatusBadge status={order.status} />

            </div>

            <h2 className="mt-3 text-[18px] font-semibold tracking-tight">
              {order.name}
            </h2>

            <div className="mt-2 flex items-center gap-4 text-[13px] text-black/55">

              <span>Size {order.size}</span>

              <span>{order.color}</span>

            </div>

          </div>

          {/* Bottom */}

          <div className="mt-5 flex items-center justify-between">

            <div>

              <p className="text-[12px] text-black/45">
                {order.date}
              </p>

              <h3 className="mt-1 text-[16px] font-semibold">
                ₹{order.price.toLocaleString("en-IN")}
              </h3>

            </div>

            <div
              className="
                flex
                items-center
                gap-1

                text-[13px]
                font-medium

                transition-transform
                duration-300

                group-hover:translate-x-1
              "
            >
              View

              <ChevronRight size={17} />

            </div>

          </div>

        </div>

      </div>
    </Link>
  );
}