import Hero from "@/components/hero/Hero";
import LatestDrop from "@/components/latest drop/LatestDrop";
import FeaturedCarousel from "@/components/featured carausel/FeaturedCarousel";
import Products from "@/components/products";
import TermsSection from "@/components/terms/TermsSection";

export default function Home() {
  return (
    <>
      <Hero />

      <LatestDrop />

      <FeaturedCarousel />

      <Products />

      <TermsSection />
    </>
  );
}