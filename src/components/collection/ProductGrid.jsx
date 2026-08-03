import ProductCard from "@/components/product/ProductCard";

export default function ProductGrid({
  products,
}) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">

      {products.map((product) => (

        <ProductCard
          key={product.id}
          {...product}
        />

      ))}

    </div>
  );
}