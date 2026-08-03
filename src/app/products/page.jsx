"use client";

import { useState } from "react";

import products from "@/components/product-details/products";
import ProductGallery from "@/components/product-details/ProductGallery";
import ProductInfo from "@/components/product-details/ProductInfo";
import SizeSelector from "@/components/product-details/SizeSelector";
import ActionButtons from "@/components/product-details/ActionButtons";
import ProductTabs from "@/components/product-details/ProductTabs";
import RelatedProducts from "@/components/product-details/RelatedProducts";

export default function ProductPage() {
  const product = products[0];

  const [selectedSize, setSelectedSize] = useState("M");

  return (
    <main className="min-h-screen bg-[#ECECE8]">
      <div className="mx-auto w-full max-w-[1700px] px-0 lg:w-[94%] lg:px-0 pt-0 lg:pt-8 pb-10">

        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[1.8fr_0.9fr]">

          {/* Left */}

            <ProductGallery images={product.images} />
  

          {/* Right */}

          <div className="lg:sticky lg:top-[72px] self-start">

            <ProductInfo
              name={product.name}
              price={product.price}
              badge={product.badge}
            />

            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSelect={setSelectedSize}
            />

            <ActionButtons
              selectedSize={selectedSize}
              onAddToBag={() => console.log("Add To Bag")}
              onBuyNow={() => console.log("Buy Now")}
            />

            <ProductTabs
              description={product.description}
              details={product.details}
              washcare={product.washcare}
              shipping={product.shipping}
            />

          </div>

        </div>

        <RelatedProducts currentSlug={product.slug} />

      </div>
    </main>
  );
}