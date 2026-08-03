"use client";

import Link from "next/link";
import ProductGrid from "./ProductGrid";

export default function ProductSelection({
  title,
  buttonText = "Discover more",
  buttonLink = "#",
  showButton = true,
  products = [],
}) {
  return (
    <section className="w-full bg-[#ECECE8] py-12 md:py-5">
      <div className="mx-auto w-full max-w-[1600px] px-5 md:px-8 xl:px-10">

        {(title || showButton) && (
          <div className="mb-5 flex items-center justify-between">

            {title ? (
              <h2 className="text-[14px] font-semibold tracking-tight">
                {title}
              </h2>
            ) : (
              <div />
            )}

            {showButton && (
              <Link
                href={buttonLink}
                className="inline-flex items-center gap-2 text-[13px] bg-white px-4 py-1 rounded-[28px] font-medium transition-all duration-300 hover:opacity-70"
              >
                {buttonText}
              </Link>
            )}

          </div>
        )}

        <ProductGrid products={products} />

      </div>
    </section>
  );
}