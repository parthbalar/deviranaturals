"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

import AddToCartButton from "@/app/components/AddToCartButton";
import BuyNowButton from "@/app/components/BuyNowButton";
import IngredientMarquee from "@/app/components/IngredientMarquee";
import RitualStep from "@/app/components/RitualStep";
import SustainabilityBanner from "@/app/components/SustainabilityBanner";

export default function LuxuryHomePage() {
  const { data: session } = useSession();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Parallax Scroll Effect for Hero
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 800], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

// Editorial Hero Slides
  const heroSlides = [
    {
      id: "slide-1",
      subtitle: "Pure Botanical Harvest",
      title: "Essence of Purity.",
      description: "Hand-selected wild botanicals blended into ultra-nourishing oils for radiant, balanced skin.",
      ctaText: "Explore Collection",
      ctaLink: "/shop",
      // Dark moody amber serum bottle 
      image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=2680&auto=format&fit=crop", 
      fallbackBg: "bg-gradient-to-br from-[#1a1918] via-[#0f0f0f] to-black",
    },
    {
      id: "slide-2",
      subtitle: "The Mindful Experience",
      title: "Tactile Rituals.",
      description: "Consciously crafted formulations designed to elevate your daily self-care ceremonies.",
      ctaText: "Discover Combos",
      ctaLink: "/combos",
      // Elegant minimalist botanical shadow and stone texture
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=2574&auto=format&fit=crop", 
      fallbackBg: "bg-gradient-to-bl from-zinc-900 via-[#111] to-black",
    },
  ];

  // Fetch Live Products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(Array.isArray(data) ? data.slice(0, 4) : (data.products || []).slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1c1c1c] selection:bg-stone-800 selection:text-white overflow-x-hidden font-sans">
      
      {/* ================= CINEMATIC HERO SECTION ================= */}
      <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden bg-black">
        
        {/* Background Image / Blur transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={heroSlides[currentSlide].id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className={`absolute inset-0 z-0 ${heroSlides[currentSlide].fallbackBg}`}
          >
            {/* Cinematic Film Grain Overlay */}
            <div className="absolute inset-0 z-20 opacity-[0.15] mix-blend-overlay pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" />
            
            {/* Vignette & Contrast Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 z-10" />
            <div className="absolute inset-0 bg-black/30 z-10" />

            {/* Slow moving Ken Burns Image */}
            <motion.img 
              src={heroSlides[currentSlide].image}
              alt="Devira Atmosphere"
              animate={{ scale: [1, 1.08] }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
              className="object-cover w-full h-full opacity-80"
            />
          </motion.div>
        </AnimatePresence>

        {/* Parallax Hero Content */}
        <motion.div 
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-30 max-w-7xl mx-auto px-6 lg:px-12 w-full flex flex-col items-center text-center h-full justify-center mt-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ y: 20, opacity: 0, filter: "blur(5px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(5px)", transition: { duration: 0.6 } }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl text-white space-y-6"
            >
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-medium text-stone-300">
                {heroSlides[currentSlide].subtitle}
              </span>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-tighter leading-[1.05]">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-sm md:text-base text-stone-300 font-light leading-relaxed max-w-lg mx-auto">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="pt-8">
                <Link
                  href={heroSlides[currentSlide].ctaLink}
                  className="group relative inline-flex items-center justify-center px-12 py-4 border border-white/30 text-white text-[10px] font-bold uppercase tracking-[0.25em] overflow-hidden transition-all hover:border-white"
                >
                  <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                    {heroSlides[currentSlide].ctaText}
                  </span>
                  <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[0.22,1,0.36,1] z-0" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-[1px] transition-all duration-700 ease-in-out ${
                currentSlide === index ? "w-12 bg-white" : "w-4 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ================= BRAND MANIFESTO ================= */}
      <section className="py-32 md:py-48 px-6 lg:px-12 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold block">
            The Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-stone-900 leading-[1.3]">
            Formulated with profound respect for nature, science, and the tactile rituals of daily skincare.
          </h2>
          <div className="w-[1px] h-16 bg-stone-300 mx-auto" />
          <p className="text-stone-500 font-light text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Every bottle of Devira Naturals contains pure active botanical extracts free from synthetic fillers, delivering uncompromised efficacy directly to your skin barrier.
          </p>
        </motion.div>
      </section>

      {/* ================= DYNAMIC PRODUCT SHOWCASE ================= */}
      <section className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto border-t border-stone-200/50">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block mb-3">
              Live Inventory
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-wide text-stone-900">
              Featured Archive
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
          >
            Explore Full Catalog
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-[3/4] bg-stone-200/50 animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-32 border border-stone-200/50">
            <p className="text-stone-400 uppercase tracking-widest text-xs font-medium">
              New collections arriving shortly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
            {products.map((product, idx) => (
              <motion.div 
                key={product._id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group flex flex-col"
              >
                <Link
                  href={`/product/${product._id}`}
                  className="relative aspect-[3/4] bg-[#F2EFE9] overflow-hidden mb-8 block"
                >
                  {product.stock <= 0 && (
                    <div className="absolute top-4 left-4 z-20 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">
                      Sold Out
                    </div>
                  )}
                  {product.mainImage ? (
                    <Image
                      src={product.mainImage}
                      alt={product.name}
                      fill
                      className="object-cover scale-100 group-hover:scale-110 transition-transform duration-[2s] ease-[0.22,1,0.36,1]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs font-light tracking-widest uppercase">
                      No Image
                    </div>
                  )}
                  {/* Subtle dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700 pointer-events-none" />
                </Link>

                <div className="flex flex-col flex-grow text-center">
                  <Link href={`/product/${product._id}`} className="block mb-6">
                    <p className="text-[9px] text-stone-400 uppercase tracking-[0.3em] mb-2 font-medium">
                      {product.category}
                    </p>
                    <h3 className="text-sm font-medium text-stone-900 mb-2 group-hover:text-stone-500 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-stone-600 font-light text-sm">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </Link>

                  <div className="flex gap-3 mt-auto">
                    <AddToCartButton
                      product={product}
                      className="flex-1 border border-stone-200 bg-transparent text-stone-900 py-3 text-[9px] font-bold uppercase tracking-widest hover:border-stone-900 transition-colors"
                    />
                    <BuyNowButton
                      product={product}
                      className="flex-1 bg-stone-900 border border-stone-900 text-white py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ================= MODULAR COMPONENTS ================= */}
      <IngredientMarquee />
      <RitualStep />
      <SustainabilityBanner />

      {/* ================= CALL TO ACTION BANNER ================= */}
      <section className="bg-black text-white py-32 px-6 text-center relative overflow-hidden">
        
        {/* Film grain for the footer to match hero */}
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto space-y-10 relative z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-stone-400 block">
            Begin Your Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight text-stone-100">
            Experience uncompromised botanical luxury today.
          </h2>
          <p className="text-stone-400 font-light text-sm leading-relaxed">
            {session
              ? "Explore our newest arrivals and manage your personal bag."
              : "Sign in or create an account to curate your personal botanical bag and access exclusive rituals."}
          </p>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-12 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-stone-200 transition-colors"
            >
              Shop Collection
            </Link>
            {!session && (
              <Link
                href="/signin"
                className="w-full sm:w-auto px-12 py-4 border border-stone-700 text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:border-white transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
}