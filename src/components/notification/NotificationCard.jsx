"use client";

import { useEffect, useRef } from "react";

export default function NotificationCard({
    notification,
    onClose,
}) {
    const audioRef = useRef(null);

    useEffect(() => {
        if (!notification) return;

        // Play notification sound
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => { });
        }

        // Mobile vibration
        if ("vibrate" in navigator) {
            navigator.vibrate(20);
        }

        const timer = setTimeout(() => {
            onClose();
        }, notification.duration || 3000);

        return () => clearTimeout(timer);
    }, [notification, onClose]);

    if (!notification) return null;

    const isCart = notification.type === "cart";
    const isWishlist = notification.type === "wishlist";
    const isSuccess = notification.type === "success";

    const soundMap = {
        welcome: "/sounds/welcome.mp3",
        cart: "/sounds/cart.mp3",
        wishlist: "/sounds/wishlist.mp3",
        success: "/sounds/success.mp3",
        error: "/sounds/error.mp3",
    };

    return (
        <>
            <audio
                ref={audioRef}
                src={soundMap[notification.type] || "/sounds/welcome.mp3"}
                preload="auto"
            />

            <div
                className="
          fixed
          z-[9999]

          right-4
          top-4

          md:right-6
          md:top-6

          max-sm:right-4
          max-sm:bottom-5
          max-sm:top-auto

          animate-in
          slide-in-from-right
          duration-300
        "
            >
                <div
                    className="
            w-[330px]
            max-w-[calc(100vw-32px)]

            rounded-[28px]

            border
            border-white/20

            bg-white/70

            backdrop-blur-3xl

            shadow-[0_20px_60px_rgba(0,0,0,.18)]

            p-4
          "
                >
                    {isCart ? (

                        <div className="flex items-center gap-4">

                            <img
                                src={notification.image}
                                alt=""
                                className="h-20 w-20 rounded-2xl object-cover"
                            />

                            <div className="flex flex-col">

                                <span className="text-sm text-black/60">
                                    Added to Bag
                                </span>

                                <h3 className="text-lg font-semibold">
                                    {notification.title}
                                </h3>

                                <p className="text-sm text-black/60">
                                    {notification.price}
                                </p>

                            </div>

                        </div>

                    ) : isWishlist ? (

                        <div className="flex items-center gap-4">

                            <img
                                src={notification.image}
                                alt=""
                                className="h-20 w-20 rounded-2xl object-cover"
                            />

                            <div className="flex flex-col">

                                <span className="text-sm text-black/60">
                                    Added to Wishlist
                                </span>

                                <h3 className="text-lg font-semibold">
                                    {notification.title}
                                </h3>

                                <p className="text-sm text-black/60">
                                    {notification.price}
                                </p>

                            </div>

                        </div>

                    ) : (

                        <div className="flex items-center gap-4">

                            <div
                                className="
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-2xl
        bg-black
      "
                            >
                                <img
                                    src="/images/logo/logo-white.svg"
                                    alt=""
                                    className="w-7"
                                />
                            </div>

                            <div>

                                <span className="text-xs uppercase tracking-[0.3em] text-black/50">
                                    Welcome
                                </span>

                                <h3 className="text-xl font-semibold leading-tight">
                                    Known
                                    <br />
                                    Strangers
                                </h3>

                            </div>

                        </div>

                    )}
                </div>
            </div>
        </>
    );
}