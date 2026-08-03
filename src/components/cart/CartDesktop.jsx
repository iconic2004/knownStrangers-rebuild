"use client";

import { useMemo, useState } from "react";

const initialItems = [
  {
    id: 1,
    name: "Orng Tiger Fury T-Shirt",
    price: 4900,
    image: "/images/products/demo.webp",
    quantity: 1,
  },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function CartDesktop() {
  const [items, setItems] = useState(initialItems);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const deliveryCharges = 50;
  const total = subtotal + deliveryCharges;

  const updateQuantity = (id, delta) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#efefef] text-black">
      <div className="mx-auto flex rounded- min-h-screen max-w-[720px] flex-col justify-between px-5 pb-28 pt-8 lg:px-0">
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-[15px] bg-[#f4f4f4] px-3 py-3 shadow-[0_0_0_1px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[86px] w-[86px] rounded-[4px] object-cover"
                />

                <div className="flex flex-col gap-2">
                  <p className="text-[12px] font-medium text-black">{item.name}</p>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-lg"
                    >
                      −
                    </button>
                    <div className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-sm">
                      {item.quantity}
                    </div>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <p className="text-[12px] font-medium text-black">
                  {currency.format(item.price * item.quantity)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-[11px] uppercase tracking-wide text-black/55 transition hover:text-black"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-10 bg-[#ECECE8] border-t border-black/10">
        <div className="mx-auto max-w-[720px] px-5 py-5">

          {/* Price Breakdown */}

          <div className="space-y-2 mb-5">

            <div className="flex items-center justify-between text-[13px]">

              <span className="text-black/60">
                Subtotal
              </span>

              <span className="font-medium">
                {currency.format(subtotal)}
              </span>

            </div>

            <div className="flex items-center justify-between text-[13px]">

              <span className="text-black/60">
                Delivery
              </span>

              <span className="font-medium">
                {currency.format(deliveryCharges)}
              </span>

            </div>

            <div className="border-t border-black/10 pt-3 flex items-center justify-between">

              <span className="text-[16px] font-semibold">
                Total
              </span>

              <span className="text-[18px] font-semibold">
                {currency.format(total)}
              </span>

            </div>

          </div>

          {/* Checkout Button */}

          <button
            className="
        flex
        w-full
        items-center
        justify-center

        rounded-full

        bg-black

        py-4

        text-[14px]
        font-medium

        text-white

        transition-all
        duration-300

        hover:scale-[0.99]
        active:scale-95
      "
          >
            Checkout
          </button>

        </div>
      </div>
    </main>
  );
}
