"use client";

import { Heart, ShoppingBag } from "lucide-react";

export default function WishlistProductCard({
  product,
}) {
  return (
    <div
      className="
        flex
        gap-5
        rounded-2xl
        border
        border-neutral-200
        bg-white
        p-4
        transition-all
        hover:shadow-md
      "
    >
      {/* Image */}

      <div className="relative">

        <img
          src={product.image}
          alt={product.name}
          className="
            h-[150px]
            w-[120px]
            rounded-xl
            object-cover
          "
        />

        {/* Remove */}

        <button
          className="
            absolute
            right-2
            top-2
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-white/90
            backdrop-blur
            shadow-sm
          "
        >
          <Heart
            size={15}
            fill="currentColor"
            className="text-black"
          />
        </button>

      </div>

      {/* Details */}

      <div className="flex flex-1 flex-col">

        <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          {product.category}
        </p>

        <h3 className="mt-2 text-[18px] font-medium">
          {product.name}
        </h3>

        <p className="mt-2 text-neutral-500 text-sm">
          Size : {product.size}
        </p>

        <p className="mt-4 text-xl font-semibold">
          ₹{product.price}
        </p>

        <div className="mt-auto pt-6">

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              gap-2
              rounded-full
              bg-black
              px-6
              text-sm
              font-medium
              text-white
              transition
              hover:opacity-90
            "
          >
            <ShoppingBag size={16} />

            Move to Cart
          </button>

        </div>

      </div>

    </div>
  );
}