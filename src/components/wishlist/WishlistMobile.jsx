"use client";

import { Heart, ShoppingBag, Clock3 } from "lucide-react";
import WishlistFooter from "./WishlistFooter";

export default function WishlistMobile({
    isLoggedIn,
    wishlist,
}) {
    const isEmpty = wishlist.length === 0;

    return (
        <main className="flex min-h-screen flex-col bg-[#EFEFEF]">

            {/* Header */}

            <div className="bg-[#EFEFEF]">

                <div className="flex items-center justify-center mt-4 px-5 py-4">

                    <h1 className="text-[14px] font-semibold">
                        Wishlist
                    </h1>

                </div>

            </div>

            <div className="flex flex-1 flex-col">

                {/* ---------------- GUEST ---------------- */}

                {!isLoggedIn && (

                    <div
                        className="
                            flex
                            h-full
                            flex-col
                            justify-center

                            px-6
                            py-12
                        "
                        >

                        <div className="flex justify-center">

                            <div className="h-20 w-20 rounded-full bg-[#e3e3e3] flex items-center justify-center">

                                <Heart
                                    size={34}
                                    strokeWidth={1.7}
                                    className="text-[#8C73E6]"
                                />

                            </div>

                        </div>

                        <h2 className="mt-6 text-center text-[15px] tracking-tight font-semibold">
                            Save things as you browse
                        </h2>

                        <p className="mt-2 text-center text-[12px] text-neutral-500 leading-4">
                            Tap ♡ on any product. <br />
                            It lands here so you don&apos;t lose it.
                        </p>

                        {/* Info */}

                        <div className="mt-2 rounded-2xl bg-[#FFF4DF] p-5">

                            <div className="flex gap-3">

                                <Clock3
                                    size={18}
                                    className="mt-1 text-[#C97718]"
                                />

                                <p className="text-[13px] leading-4 text-[#8A5B1F]">

                                    Saves stay through this session.

                                    <span className="font-semibold">
                                        {" "}
                                        Log in to keep them permanently.
                                    </span>

                                </p>

                            </div>

                        </div>

                        <button
                            className="
              mt-4
              h-10
              w-full
              rounded-full
              bg-black
              text-white
              text-[12px]
              font-semibold
              flex
              items-center
              justify-center
              gap-2
            "
                        >
                            Log in

                        </button>

                        <button
                            className="
              mt-2
              h-10
              w-full
              rounded-full
              border
              border-neutral-300
              text-[12px]
            "
                        >
                            Keep Browsing
                        </button>

                    </div>

                )}

                {/* ---------------- EMPTY ---------------- */}

                {isLoggedIn && isEmpty && (

                    <div
                        className="
                            flex
                            h-full
                            flex-col
                            justify-center

                            px-6
                            py-12
                        "
                        >

                        <div className="flex justify-center">

                            <div className="h-20 w-20 rounded-full bg-neutral-100 flex items-center justify-center">

                                <ShoppingBag
                                    size={34}
                                    strokeWidth={1.7}
                                />

                            </div>

                        </div>

                        <h2 className="mt-6 text-center text-[24px] font-semibold">
                            Your wishlist is empty
                        </h2>

                        <p className="mt-2 text-center text-[14px] text-neutral-500 leading-6">
                            Start saving products you love.
                        </p>

                        <button
                            className="
              mt-8
              h-12
              w-full
              rounded-full
              bg-black
              text-white
              text-[14px]
              font-medium
            "
                        >
                            Start Browsing
                        </button>

                    </div>

                )}

                {/* ---------------- PRODUCTS ---------------- */}

                {isLoggedIn && !isEmpty && (

                    <div className="px-5 py-5">

                        <div className="space-y-5">

                            {wishlist.map((product) => (

                                <div
                                    key={product.id}
                                    className="flex gap-4"
                                >

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="
                    h-24
                    w-24
                    rounded-xl
                    object-cover
                  "
                                    />

                                    <div className="flex-1">

                                        <h3 className="text-[15px] font-medium">
                                            {product.name}
                                        </h3>

                                        <p className="mt-1 text-[13px] text-neutral-500">
                                            {product.category}
                                        </p>

                                        <p className="mt-3 font-semibold">
                                            INR{product.price}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

            </div>

            <WishlistFooter wishlist={wishlist} />

        </main>
    );
}