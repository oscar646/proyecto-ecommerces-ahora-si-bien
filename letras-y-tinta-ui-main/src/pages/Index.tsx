import { Navbar } from "@/components/Navbar";
import { CategoryNav } from "@/components/CategoryNav";
import { HeroBanner } from "@/components/HeroBanner";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { PopularCategories } from "@/components/PopularCategories";
import { InfoSection } from "@/components/InfoSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CategoryNav />
      <main className="flex-1">
        <HeroBanner />
        <FeaturedProducts />
        <PopularCategories />
        <InfoSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
