"use client";

export default function WishlistFooter({
    wishlist = [],
}) {
    const productCount = wishlist.length;

    const inStock = wishlist.filter(
        (item) => item.inStock !== false
    ).length;

    const totalValue = wishlist.reduce(
        (total, item) => total + (item.price || 0),
        0
    );

    return (
        <div
            className="
                bg-[#CFCFCF]
                rounded-t-[28px]
                px-2
                pt-3
                pb-2
                "
                    >
            <div className="mx-auto w-full max-w-[1400px]">

                {/* Top Capsules */}

                <div className="grid grid-cols-3 gap-1">

                    <div
                        className="
              h-9
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              text-[11px]
              font-medium
            "
                    >
                        In stock : {inStock}
                    </div>

                    <div
                        className="
              h-9
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              text-[11px]
              font-medium
            "
                    >
                        Product count : {productCount}
                    </div>

                    <div
                        className="
              h-9
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              text-[11px]
              font-medium
            "
                    >
                        Total Value : ₹{totalValue.toFixed(2)}
                    </div>

                </div>

                {/* Checkout */}

                <button
                    disabled={productCount === 0}
                    className={`
            mt-4
            w-full
            h-12
            rounded-full
            text-[11px]
            font-medium
            transition-all
            ${productCount === 0
                            ? "bg-black/80 text-neutral-400 cursor-not-allowed"
                            : "bg-black text-white hover:opacity-90"
                        }
          `}
                >
                    Proceed to Checkout
                </button>

            </div>
        </div>
    );
}