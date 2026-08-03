import CollectionPage from "@/components/collection/CollectionPage";
import products from "@/components/collection/products";

export default async function Collection({ params }) {
  const { slug } = await params;

  return (
    <CollectionPage
      title={slug.replace("-", " ").toUpperCase()}
      subtitle="Known Strangers Collection"
      products={products}
    />
  );
}