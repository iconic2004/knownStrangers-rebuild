"use client";

import { useState } from "react";

import ProductInfo from "./ProductInfo";
import SizeSelector from "./SizeSelector";
import ActionButtons from "./ActionButtons";
import ProductTabs from "./ProductTabs";

export default function ProductDetails({ product }) {
  const [selectedSize, setSelectedSize] = useState("");

  return (
    <aside
      className="
        h-fit
        lg:sticky
        lg:top-5
        self-start
      "
    >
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
    </aside>
  );
}