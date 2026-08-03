"use client";

import Link from "next/link";
import Image from "next/image";
import products from "./products";
import { ArrowUpRight } from "lucide-react";

export default function RelatedProducts({ currentSlug }) {
  const relatedProducts = products
    .filter((product) => product.slug !== currentSlug)
    .slice(0, 4);

  return (
    <section className="mt-2">

      <div className="mb-2 flex items-center justify-between">

        <div>

          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em]">
            You may also like
          </h2>
        </div>

      </div>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

        {relatedProducts.map((product) => (

          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group"
          >

            <div className="overflow-hidden rounded-[26px] bg-white">

              <div className="relative aspect-[4/5] overflow-hidden">

                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs text-white">
                    {product.badge}
                  </span>
                )}

              </div>

              <div className="flex items-start justify-between p-5">

                <div>

                  <h3 className="text-[16px] font-medium">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[15px] text-neutral-500">
                    ₹{product.price}
                  </p>

                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:bg-black group-hover:text-white">

                  <ArrowUpRight size={18} />

                </div>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}