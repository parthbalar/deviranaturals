import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-stone-300 pt-20 md:pt-32 pb-8 px-6 lg:px-12 relative overflow-hidden font-sans border-t border-white/10">
      
      {/* Cinematic Film Grain Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.08] mix-blend-overlay pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 lg:gap-8 pb-16 md:pb-24">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4 md:space-y-8 text-center md:text-left pr-0 md:pr-12">
            <Link href="/" className="text-[11px] uppercase tracking-[0.4em] font-medium text-white block">
              Devira Naturals
            </Link>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              Uncompromising botanical luxury and cold-pressed skincare formulations designed for mindful daily rituals. Protected by violet glass.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-4 md:space-y-6 text-center md:text-left">
            <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-600">Exploration</h4>
            <ul className="space-y-3 md:space-y-4 text-xs font-light tracking-wide text-stone-400">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors duration-300">The Collection</Link>
              </li>
              <li>
                <Link href="/combos" className="hover:text-white transition-colors duration-300">Ritual Combos</Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors duration-300">Personal Bag</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-300">Our Heritage</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2 space-y-4 md:space-y-6 text-center md:text-left">
            <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-600">Client Care</h4>
            <ul className="space-y-3 md:space-y-4 text-xs font-light tracking-wide text-stone-400">
              <li>
                <Link href="/signin" className="hover:text-white transition-colors duration-300">Account & Orders</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors duration-300">Contact Concierge</Link>
              </li>
              <li>
                <span className="text-stone-600 cursor-not-allowed">Shipping & Returns</span>
              </li>
              <li>
                <span className="text-stone-600 cursor-not-allowed">Botanical Ethics</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="md:col-span-4 space-y-4 md:space-y-6 text-center md:text-left">
            <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-600">The Devira Dispatch</h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Subscribe to receive private invitations, early access to new extractions, and botanical insights.
            </p>
            <form className="relative mt-2 md:mt-4 group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-stone-800 py-3 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-stone-400 transition-colors rounded-none"
                required
              />
              <button 
                type="submit" 
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[9px] uppercase tracking-[0.2em] font-bold text-stone-500 group-hover:text-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Details Row */}
        <div className="pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] text-stone-600 font-medium gap-4 md:gap-6 border-t border-white/10">
          <p>© {new Date().getFullYear()} Devira Naturals.</p>
          <div className="flex items-center gap-4 md:gap-6">
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Terms</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>

      {/* Massive Architectural Logotype - FIXED: Changed leading and added padding bottom */}
      <div className="relative z-0 mt-12 md:mt-20 w-full flex justify-center pointer-events-none select-none">
        <h1 className="text-[8vw] leading-none font-light tracking-[0.1em] text-white/[0.06] text-center whitespace-nowrap pb-4 md:pb-8">
          DEVIRA NATURALS
        </h1>
      </div>

    </footer>
  );
}