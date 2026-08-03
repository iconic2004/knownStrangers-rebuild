"use client";

import { Heart, ShoppingBag, Clock3, ArrowRight } from "lucide-react";
import WishlistFooter from "./WishlistFooter";
import WishlistProductCard from "./WishlistProductCard";
import Link from "next/link";

export default function WishlistDesktop({
    isLoggedIn,
    wishlist,
}) {
    const isEmpty = wishlist.length === 0;

    return (
        <main className="bg-[#EFEFEF]">

            {/* CONTENT */}

            <div className="mx-auto max-w-[620px] pt-8 pb-8">

                {/* ---------------- GUEST ---------------- */}

                {!isLoggedIn && (
                    <>

                        <div className="flex justify-center">

                            <div className="h-18 w-18 rounded-full bg-[#F3EEFF] flex items-center justify-center">
                                <Heart
                                    size={34}
                                    strokeWidth={1.7}
                                    className="text-[#8C73E6]"
                                />
                            </div>

                        </div>

                        <h2 className="mt-2 text-center text-[14px] tracking-tight font-semibold">
                            Save things as you browse
                        </h2>

                        <p className="mt-1 text-center text-[12px] text-neutral-500">
                            Tap ♡ on any product. It lands here so you don't lose it.
                        </p>

                        {/* INFO */}

                        <div className="mt-7 rounded-2xl bg-[#FFF4DF] p-5">

                            <div className="flex justify-center items-start gap-2">

                                <Clock3
                                    size={18}
                                    className="mt-1 text-[#D17916]"
                                />

                                <p className="text-[14px] leading-4  text-[#8A5B1F]">
                                    Saves stay through this session.
                                    <span className="font-semibold">
                                        {" "}
                                        Log in to keep them permanently.
                                    </span>
                                </p>

                            </div>

                        </div>

                        <div className="my-2" />

                        {/* BUTTONS */}

                        <button
                            className="
                w-full
                h-10
                rounded-2xl
                border
                border-black
                text-[13px]
                font-medium
                tracking-tight
                flex
                items-center
                justify-center
                gap-2
              "
                        >
                            Log in to save permanently

                        </button>

                        <Link
                            href="/"
                            className="
                mt-2
                w-full
                h-5
                rounded-[28px]
                border
                border-neutral-300
                text-[13px]
                tracking-tight
                font-medium
              "
                        >
                            Keep browsing first
                        </Link>

                        <p className="mt-4 text-center text-[12px] tracking-tight text-neutral-500">

                            No account?{" "}

                            <span className="font-semibold text-black underline">
                                Sign up — it takes a minute
                            </span>

                        </p>

                    </>
                )}

                {/* ---------------- LOGGED IN EMPTY ---------------- */}

                {isLoggedIn && isEmpty && (
                    <>

                        <div className="flex justify-center">

                            <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center">

                                <ShoppingBag
                                    size={34}
                                    strokeWidth={1.7}
                                    className="text-neutral-500"
                                />

                            </div>

                        </div>

                        <h2 className="mt-2 text-center text-[30px] font-semibold">
                            Things you don't save,
                            you'll forget
                        </h2>

                        <p className="mt-2 text-center text-[15px] text-neutral-500">
                            That product you meant to come back to?
                            Already gone from memory.
                        </p>

                        <div className="mt-9.5 rounded-2xl bg-[#FFF4DF] p-6">

                            <ul className="space-y-3 text-[15px] text-[#9A631E]">

                                <li>• Prices change. Saving lets you catch a drop before it's too late.</li>

                                <li>• Stock runs out. A wishlist holds your place without committing your wallet.</li>

                                <li>• Tabs close. Carts reset. Your wishlist doesn't.</li>

                            </ul>

                        </div>

                        <div className="my-8 border-t border-neutral-300" />

                        <Link
                            href="/"
                            className="
    mt-8
    h-12
    w-full
    rounded-full
    border
    border-black
    text-center
    text-white
    text-[14px]
    font-medium
    flex
    items-center
    justify-center
  "
                        >
                            Start Browsing
                        </Link>

                    </>
                )}

                {/* PRODUCTS SCREEN BAAD ME */}
                {isLoggedIn && !isEmpty && (
                    <div className="space-y-6">

                        {wishlist.map((product) => (
                            <WishlistProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}

                    </div>
                )}

            </div>

            <WishlistFooter
                wishlist={wishlist}
            />

        </main>
    );
}