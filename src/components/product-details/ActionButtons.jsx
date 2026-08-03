"use client";

import { ShoppingBag, CreditCard } from "lucide-react";

export default function ActionButtons({
  selectedSize,
  onAddToBag,
  onBuyNow,
}) {
  const disabled = !selectedSize;

  return (
    <div className="rounded-b-[15px] bg-white p-4 ">

      <div className="flex flex-col sm:flex-row gap-3">
        {/* Add To Bag */}
        <button
          onClick={onAddToBag}
          disabled={disabled}
          className={`
            group
            flex
            h-12
            flex-1
            items-center
            justify-center
            gap-2
            rounded-full
            text-sm
            font-[15px]

            ${
              disabled
                ? "cursor-not-allowed bg-neutral-300 text-neutral-500"
                : "bg-black text-white "
            }
          `}
        >

          Add to bag
        </button>

        {/* Buy Now */}
        <button
          onClick={onBuyNow}
          disabled={disabled}
          className={`
            group
            flex
            h-12
            flex-1
            items-center
            justify-center
            gap-1
            rounded-full
            border
            text-sm
            font-[15px]

            ${
              disabled
                ? "cursor-not-allowed border-neutral-300 bg-neutral-100 text-neutral-400"
                : "border-black bg-white text-black"
            }
          `}
        >


          Buy now
        </button>
      </div>

      {!selectedSize && (
        <p className="text-center text-[13px] text-neutral-500">
          Please select a size before continuing.
        </p>
      )}

    </div>
  );
}