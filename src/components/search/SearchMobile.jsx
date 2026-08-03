"use client";

import { Search, X } from "lucide-react";

export default function SearchMobile({
  query,
  setQuery,
  filteredProducts,
  searchData,
  onClose,
}) {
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

            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search here..."
              className="
                w-full
                h-11
                rounded-full
                bg-[#ECECEC]
                pl-5
                pr-11
                text-[12px]
                outline-none
              "
            />

          </div>

        </div>

        {/* Body */}

        <div className="flex-1 overflow-y-auto px-5 py-5">

          <h3 className="text-[12px] font-semibold tracking-tight mb-4">
            Collections
          </h3>

          <div className="space-y-0.5">

            {filteredProducts.slice(0, 4).map((product) => (

              <button
                key={product.id}
                className="w-full text-left"
              >

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    py-3
                    border-b
                    border-neutral-200
                  "
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="
                      w-[46px]
                      h-[46px]
                      rounded-[8px]
                      object-cover
                      flex-shrink-0
                    "
                  />

                  <div>

                    <h4 className="text-[12px] font-medium">
                      {product.name}
                    </h4>

                    <p className="text-[11px] text-neutral-500">
                      {product.category}
                    </p>

                  </div>

                </div>

              </button>

            ))}

          </div>

        </div>

        {/* Footer */}

        <div className="border-t border-neutral-200 px-5 py-4">

          <div className="grid grid-cols-2 gap-y-2 text-[11px]">

            <button className="text-left">Our Story</button>
            <button className="text-left">Members Login</button>

            <button className="text-left">Collaborations</button>
            <button className="text-left">Career</button>

            <button className="text-left">Media & Press</button>
            <button className="text-left">Order Support</button>

          </div>

        </div>

      </div>

    </div>
  );
}