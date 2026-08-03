"use client";

import ProductCard from "@/components/product/ProductCard";
import products from "./data";

export default function Products() {
  return (
    <section className="mt-4 md:mt-2 md:mb-2 w-full bg-[#ECECE8] py-12 md:py-15">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-6 lg:px-10 xl:px-14">

        <div
          className="
          grid
    grid-cols-2
    gap-x-[8px]
    gap-y-10
    justify-center

    lg:grid-cols-[repeat(4,340px)]
          " 
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

      </div>
    </section>
  );
}