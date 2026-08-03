"use client";

import { Bookmark } from "lucide-react";

export default function ProductInfo({
  name,
  price,
  badge,
}) {
  return (
    <div className="rounded-t-[15px] bg-white p-2">

      {/* Product Name */}

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[15px] font-semibold leading-none tracking-tight text-black">
              {name}
            </h1>
            <button
              className="flex h-8 w-8 items-center justify-center text-black/60"
              aria-label="Save product"
            >
              <Bookmark size={16} />
            </button>
          </div>
          <p className=" text-[13px] font-medium tracking-tight text-black/60">
            INR {price.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

      {/* Size Guide */}

      <div className="mt-8 flex justify-end">

      </div>

    </div>
  );
}

