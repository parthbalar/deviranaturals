export default function SustainabilityBanner() {
  return (
    <section className="py-24 bg-white px-6 lg:px-12 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block">
            Conscious Packaging
          </span>
          <h2 className="text-3xl lg:text-4xl font-light uppercase tracking-tight text-stone-900 leading-snug">
            Protected by violet glass. Preserved by nature.
          </h2>
          <p className="text-sm text-stone-600 font-light leading-relaxed">
            Plastic degrades active organic compounds over time. We exclusively house our formulas in heavy-weight ultraviolet glass blocks, filtering out harmful visible light while allowing beneficial infrared and violet UVA rays to maintain molecular vitality.
          </p>
          <div className="pt-2 flex gap-8 text-xs font-bold uppercase tracking-widest text-stone-900">
            <span>100% Recyclable</span>
            <span>•</span>
            <span>Zero Plastic Policy</span>
          </div>
        </div>

        <div className="relative aspect-[16/10] bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 text-xs font-light">
          [Violet Glass Imagery / Editorial Studio Shot]
        </div>
      </div>
    </section>
  );
}