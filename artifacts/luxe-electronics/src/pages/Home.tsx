import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import TrendingProducts from "@/components/TrendingProducts";
import Categories from "@/components/Categories";
import ProductShowcase from "@/components/ProductShowcase";
import NewArrivals from "@/components/NewArrivals";
import Testimonials from "@/components/Testimonials";
import Brands from "@/components/Brands";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-background text-foreground min-h-screen selection:bg-white/20 selection:text-white">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} key="loading" />
        )}
      </AnimatePresence>

      <Navbar />

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Hero />
          <FeaturedProducts />
          <TrendingProducts />
          <Categories />
          <ProductShowcase />
          <NewArrivals />
          <Testimonials />
          <Brands />
          <Newsletter />
          <Footer />
        </motion.div>
      )}
    </main>
  );
}
