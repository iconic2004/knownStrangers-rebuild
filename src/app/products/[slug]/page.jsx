import { notFound } from "next/navigation";

import products from "@/components/product-details/products";
import ProductGallery from "@/components/product-details/ProductGallery";
import ProductDetails from "@/components/product-details/ProductDetails";
import RelatedProducts from "@/components/product-details/RelatedProducts";

export default async function ProductPage({ params }) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#ECECE8]">
            <div className="mx-auto w-[94%] max-w-[1700px] py-5">
                <div className="grid gap-5 lg:grid-cols-[1.8fr_0.9fr]">

                    {/* Left Column */}
                    <ProductGallery images={product.images} />

                    {/* Right Column */}
                    <div className="relative">
                        <div className="sticky top-24">
                            <ProductDetails product={product} />
                        </div>
                    </div>

                </div>

                <RelatedProducts currentSlug={product.slug} />
            </div>
        </main>
    );
}