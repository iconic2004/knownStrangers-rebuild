"use client";

import { Search, X } from "lucide-react";
import products from "../collection/products";

export default function CartMobile({
    open,
    onClose,
}) {

    const deliveryCharge = 50;

    const subtotal = products.reduce(
        (total, product) => total + product.price,
        0
    );

    const total = subtotal + deliveryCharge;

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[999] lg:hidden">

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
          w-11
          h-11
          rounded-full
          bg-white
          shadow-xl
          border
          border-neutral-200
          flex
          items-center
          justify-center
          z-[1000]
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
          bg-white
          rounded-t-[28px]
          overflow-hidden
          flex
          flex-col
        "
            >

                {/* Header */}

                <div className="border-b border-neutral-200 px-5 py-4">

                    <div className="relative">

                        <div className="flex items-center justify-between">
                            <h2 className="text-[15px] font-semibold tracking-tight">
                                Your Bag
                            </h2>

                            <span className="text-[12px] text-neutral-500">
                                {products.length} Items
                            </span>
                        </div>

                    </div>

                </div>

                {/* Body */}

                <div className="flex-1 overflow-y-auto px-5 py-5">

                    <h3 className="text-[12px] font-semibold tracking-tight mb-4">
                        Shopping bag
                    </h3>

                    <div className="space-y-0.5">

                        {products.map((product) => (

                            <button
                                key={product.id}
                                className="w-full text-left"
                            >

                                <div className="flex items-center gap-3 py-4 border-b border-neutral-200">

                                    <img
                                        src={product.image}
                                        className="w-16 h-16 rounded-xl object-cover"
                                    />

                                    <div className="flex-1">

                                        <h3 className="text-[13px] font-medium">
                                            {product.name}
                                        </h3>

                                        <p className="mt-1 text-[12px] text-neutral-500">
                                            ₹ {product.price}
                                        </p>

                                        <div className="mt-3 flex items-center gap-2">

                                            <button
                                                className="
                                                w-8
                                                h-8
                                                rounded-full
                                                bg-[#ECECEC]
                                                text-lg
                                                "
                                            >
                                                −
                                            </button>

                                            <div
                                                className="
                                                w-8
                                                text-center
                                                text-[13px]
                                                font-medium
                                                "
                                            >
                                                1
                                            </div>

                                            <button
                                                className="
                                            w-8
                                            h-8
                                            rounded-full
                                            bg-[#ECECEC]
                                            text-lg
                                            "
                                            >
                                                +
                                            </button>

                                        </div>
                                    </div>

                                </div>

                            </button>

                        ))}

                    </div>

                </div>

                {/* Footer */}

                <div
                    className="
                    border-t
                    border-neutral-200
                    bg-white
                    p-5
                    space-y-3
                    "
                >

                    <div className="flex justify-between text-[13px]">

                        <span>Subtotal</span>

                        <span>
                            ₹{subtotal.toLocaleString("en-IN")}
                        </span>

                    </div>

                    <div className="flex justify-between text-[13px]">

                        <span>Delivery</span>

                        <span>
                            ₹{deliveryCharge}
                        </span>

                    </div>

                    <div className="border-t border-neutral-200 pt-3 flex justify-between">

                        <span className="font-semibold">
                            Total
                        </span>

                        <span className="font-semibold">
                            ₹{total.toLocaleString("en-IN")}
                        </span>

                    </div>

                    <button
                        className="
                        w-full
                        h-12
                        rounded-full
                        bg-black
                        text-white
                        text-[13px]
                        font-medium
                        " >

                        Checkout

                    </button>

                </div>

            </div>

        </div>
    );
}