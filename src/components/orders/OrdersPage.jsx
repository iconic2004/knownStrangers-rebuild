"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";

export default function OrdersPage() {
  // Dummy data (later replace with LocalStorage / Backend)
  const [orders] = useState([
    {
      id: "KS10234",
      status: "Delivered",
      date: "29 July 2026",
      name: "Orng Tiger Fury Tee",
      image: "/images/products/demo.webp",
      size: "M",
      color: "Black",
      price: 4900,
    },
    {
      id: "KS10231",
      status: "Shipped",
      date: "Expected Tomorrow",
      name: "Known Strangers Hoodie",
      image: "/images/products/demo.webp",
      size: "L",
      color: "Grey",
      price: 6900,
    },
    {
      id: "KS10225",
      status: "Processing",
      date: "30 July 2026",
      name: "Shadow Oversized Tee",
      image: "/images/products/demo.webp",
      size: "XL",
      color: "White",
      price: 3900,
    },
  ]);

  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto max-w-[760px] px-5 py-10">

        {/* Back */}

        <Link
          href="/account"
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

        <div className="mt-8">

          <h1
            className="
              text-[32px]
              font-semibold
              tracking-tight
            "
          >
            Orders
          </h1>

          <p
            className="
              mt-2
              text-[13px]
              text-black/55
            "
          >
            Track all your purchases and order history.
          </p>

        </div>

        {/* Orders */}

        <div className="mt-10">

          {orders.length === 0 ? (

            <EmptyOrders />

          ) : (

            <div className="space-y-5">

              {orders.map((order) => (

                <OrderCard
                  key={order.id}
                  order={order}
                />

              ))}

            </div>

          )}

        </div>

      </section>

    </main>
  );
}