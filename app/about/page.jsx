'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-800 selection:text-white pb-0 font-sans">
      
      {/* ================= CINEMATIC HERO ================= */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden bg-black mt-20 lg:mt-24">
        {/* Background Image */}
        <motion.img 
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=2653&auto=format&fit=crop" 
          alt="Devira Botanical Source" 
          className="absolute inset-0 object-cover w-full h-full opacity-60 z-0"
        />
        
        {/* Gradients & Film Grain */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10" />
        <div className="absolute inset-0 z-20 opacity-[0.12] mix-blend-overlay pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" />

        <motion.div 
          initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 text-center space-y-6 px-6"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-medium text-stone-300 drop-shadow-md block">
            Our Heritage
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-tighter text-white drop-shadow-lg leading-none">
            The Devira Standard.
          </h1>
        </motion.div>
      </section>

      {/* ================= THE MANIFESTO ================= */}
      <section className="py-32 md:py-48 px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block">
            The Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-stone-900 leading-[1.3]">
            Pure ingredients. Zero synthetic compromise.
          </h2>
          <div className="w-[1px] h-16 bg-stone-300 mx-auto" />
          <p className="text-sm md:text-base text-stone-500 font-light leading-relaxed max-w-2xl mx-auto">
            Every bottle of Devira Naturals is formulated with wild-harvested plant extracts, cold-pressed oils, and powerful botanical actives. We believe skincare should be an intentional ceremony—nourishing both your skin barrier and your state of mind.
          </p>
          <p className="text-sm md:text-base text-stone-500 font-light leading-relaxed max-w-2xl mx-auto">
            By avoiding synthetic fillers, parabens, and artificial fragrances, we deliver direct efficacy straight from nature to your skin.
          </p>
        </motion.div>
      </section>

      {/* ================= EDITORIAL SPLIT SECTION ================= */}
      <section className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto border-t border-stone-200/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block border-b border-stone-200/80 pb-4">
              The Science of Violet Glass
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-stone-900 leading-[1.2]">
              Preserving molecular vitality through biophotonic technology.
            </h2>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              Standard clear or frosted glass allows visible light to penetrate and degrade active organic compounds. We exclusively house our formulations in heavy-weight biophotonic violet glass. 
            </p>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              This specialized material acts as a natural filter, blocking the complete spectrum of visible light while allowing beneficial violet, ultraviolet, and infrared wavelengths to pass through—effectively extending the lifespan and potency of our cold-pressed botanicals without the need for artificial preservatives.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] bg-stone-200 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop" 
              alt="Minimalist Stone Texture" 
              className="object-cover w-full h-full grayscale-[20%] contrast-125"
            />
          </motion.div>

        </div>
      </section>

      {/* ================= CORE PILLARS ================= */}
      <section className="bg-white py-32 px-6 lg:px-12 border-y border-stone-200/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block mb-4">
              Our Commitments
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-wide text-stone-900">
              The Botanical Standard
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0 }}
              className="space-y-6 text-center md:text-left"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 block border-b border-stone-200/80 pb-4">
                01 / Ethical Harvesting
              </span>
              <h3 className="text-xl font-light tracking-wide text-stone-900">Sustainable Origins</h3>
              <p className="text-sm text-stone-500 font-light leading-relaxed">
                We partner exclusively with sustainable organic farms and indigenous botanical reserves that practice regenerative agriculture, ensuring the land is replenished.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-6 text-center md:text-left"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 block border-b border-stone-200/80 pb-4">
                02 / Efficacy First
              </span>
              <h3 className="text-xl font-light tracking-wide text-stone-900">Cold-Pressed Extraction</h3>
              <p className="text-sm text-stone-500 font-light leading-relaxed">
                Heat destroys delicate plant enzymes. Our oils are strictly cold-pressed to ensure every vitamin, antioxidant, and lipid remains fully intact for maximum skin absorption.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-center md:text-left"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 block border-b border-stone-200/80 pb-4">
                03 / Conscious Living
              </span>
              <h3 className="text-xl font-light tracking-wide text-stone-900">Cruelty-Free Standards</h3>
              <p className="text-sm text-stone-500 font-light leading-relaxed">
                We never test on animals. Our entire catalog remains strictly cruelty-free, vegan-formulated, and environmentally responsible from soil to serum.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-32 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-xl mx-auto space-y-8"
        >
          <h2 className="text-3xl font-light tracking-tight text-stone-900">
            Experience the Collection
          </h2>
          <p className="text-sm text-stone-500 font-light leading-relaxed">
            Explore our curated selection of botanical formulations and begin your transition to uncompromised skincare.
          </p>
          <div className="pt-6">
            <Link
              href="/shop"
              className="inline-block px-12 py-4 border border-stone-900 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-transparent hover:text-stone-900 transition-colors duration-500"
            >
              Shop Formulations
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}