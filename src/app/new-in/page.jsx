import CollectionPage from "@/components/collection/CollectionPage";
import products from "@/components/collection/products";

export default function NewInPage() {
  return (
    <CollectionPage
      title="New in"
      subtitle="Latest drops"
      products={products}
    />
  );
}