import ProductSection from "@/components/product/ProductSelection";
import products from "./products";

export default function LatestDrop() {
  return (
    <ProductSection
      title="Latest drop"
      buttonText="Discover more"
      buttonLink="/new-in"
      products={products}
    />
  );
}