"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import OrderTimeline from "./OrderTimeline";
import OrderProductCard from "./OrderProductCard";
import DeliveryAddress from "./DeliveryAddress";
import PaymentInfo from "./PaymentInfo";
import OrderSummary from "./OrderSummary";
import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderDetailsPage({ order }) {
  if (!order) {
    return (
      <main className="min-h-screen bg-[#ECECE8] flex items-center justify-center">
        <div className="rounded-[28px] bg-white px-8 py-10 text-center shadow-sm">
          <h2 className="text-2xl font-semibold">
            Order not found
          </h2>

          <Link
            href="/account/orders"
            className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white"
          >
            Back to Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto max-w-[760px] px-5 py-10">

        {/* Back */}

        <Link
          href="/account/orders"
          className="
            inline-flex
            items-center
            gap-2

            text-[13px]
            font-medium

            text-black/60

            hover:opacity-60
          "
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        {/* Header */}

        <div className="mt-8 flex items-start justify-between">

          <div>

            <p className="text-[12px] uppercase tracking-[0.35em] text-black/45">
              Order
            </p>

            <h1 className="mt-2 text-[34px] font-semibold tracking-tight">
              #{order.id}
            </h1>

            <p className="mt-2 text-[13px] text-black/55">
              Placed on {order.date}
            </p>

          </div>

          <OrderStatusBadge
            status={order.status}
          />

        </div>

        {/* Timeline */}

        <div className="mt-10">

          <OrderTimeline
            status={order.status}
          />

        </div>

        {/* Product */}

        <div className="mt-8">

          <OrderProductCard
            order={order}
          />

        </div>

        {/* Delivery */}

        <div className="mt-8">

          <DeliveryAddress
            address={order.address}
          />

        </div>

        {/* Payment */}

        <div className="mt-8">

          <PaymentInfo
            payment={order.payment}
          />

        </div>

        {/* Summary */}

        <div className="mt-8">

          <OrderSummary
            order={order}
          />

        </div>

        {/* Bottom Buttons */}

        <div className="mt-10 grid grid-cols-2 gap-4">

          <button
            className="
              h-12

              rounded-full

              border
              border-black/10

              bg-white

              text-[14px]
              font-medium

              transition-all
              duration-300

              hover:bg-[#F6F6F6]
            "
          >
            Download Invoice
          </button>

          <button
            className="
              h-12

              rounded-full

              bg-black

              text-[14px]
              font-medium

              text-white

              transition-all
              duration-300

              hover:scale-[0.99]
              active:scale-95
            "
          >
            Buy Again
          </button>

        </div>

      </section>

    </main>
  );
}