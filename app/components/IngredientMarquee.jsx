'use client';

export default function IngredientMarquee() {
  const ingredients = [
    { name: 'Cold-Pressed Saffron', origin: 'Kashmir', benefit: 'Radiance & Elasticity' },
    { name: 'Wild Rosehip Seed Oil', origin: 'Chile', benefit: 'Cellular Regeneration' },
    { name: 'Blue Tansy Extract', origin: 'Morocco', benefit: 'Calming & Anti-Inflammatory' },
    { name: 'Organic Bakuchiol', origin: 'India', benefit: 'Natural Retinol Alternative' },
  ];

  return (
    <section className="py-24 bg-[#FAF9F6] border-b border-stone-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-2">
          Purity Standard
        </span>
        <h2 className="text-2xl md:text-3xl font-light uppercase tracking-wide text-stone-900">
          Rooted in Rare Botanicals
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6">
        {ingredients.map((item, idx) => (
          <div 
            key={idx} 
            className="p-8 bg-white border border-stone-200/60 rounded-sm hover:border-stone-900 transition-colors duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold block mb-4">
                Origin: {item.origin}
              </span>
              <h3 className="text-lg font-normal text-stone-900 mb-2">
                {item.name}
              </h3>
            </div>
            <p className="text-xs text-stone-600 font-light pt-6 border-t border-stone-100">
              {item.benefit}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}