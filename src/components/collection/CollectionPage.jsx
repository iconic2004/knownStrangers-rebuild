import CollectionHeader from "./CollectionHeader";
import ProductGrid from "./ProductGrid";

export default function CollectionPage({
  title,
  subtitle,
  products,
}) {
  return (
    <section className="mx-auto max-w-[1700px] px-4 py-10 lg:px-8">

      <CollectionHeader
        title={title}
        subtitle={subtitle}
        count={products.length}
      />

      <ProductGrid products={products} />

    </section>
  );
}