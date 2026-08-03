"use client";

import { Search, X } from "lucide-react";

export default function SearchDesktop({
    query,
    setQuery,
    filteredProducts,
    searchData,
    onClose,
}) {
    return (
        <div className="flex justify-center py-4 px-4">
            {/* OUTER GRAY CONTAINER */}
            <div
                className="
          w-full
        "
            >
                {/* INNER WHITE CONTAINER */}
                <div
                    className="
                        h-[370px]
                        rounded-[28px]
                        bg-white
                        overflow-hidden
                        flex
                        flex-col">

                    {/* SEARCH HEADER */}
                    <div className="px-6 py-4">
                        <div className="flex items-center gap-3">

                            <div className="relative flex-1">

                                <input
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="
          w-full
          h-[46px]
          rounded-full
          bg-[#ECECEC]
          pl-4
          pr-12
          text-[11px]
          tracking-tight
          outline-none
        "
                                />

                                {query && (
                                    <button
                                        onClick={() => setQuery("")}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500"
                                    >
                                        <X size={18} />
                                    </button>
                                )}

                            </div>

                            {/* Close Button */}

                            <button
                                onClick={onClose}
                                className="
        w-[46px]
        h-[46px]
        flex
        items-center
        justify-center
      "
                            >
                                <X size={18} />
                            </button>

                        </div>
                    </div>

                    {/* BODY */}
                    <div className="flex-1 p-6">
                        <h3 className="text-[12px] font-semibold tracking-tight mb-4">
                            Collections
                        </h3>

                        <div className="space-y-0.5">
                            {filteredProducts.slice(0, 3).map((product) => (
                                <button
                                    key={product.id}
                                    className="w-full text-left"
                                >
                                    <div className="flex items-center gap-1 py-1">

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="
        w-13
        h-13
        rounded-[6px]
        object-cover
        flex-shrink-0
      "
                                        />

                                        <div>
                                            <h4 className="text-[11px] font-medium text-neutral-900/80">
                                                {product.name}
                                            </h4>

                                            <p className="text-[10px] text-neutral-500">
                                                {product.category}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Divider */}

                                    <div className="w-[620px] border-b border-neutral-200 mt-2"></div>

                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}