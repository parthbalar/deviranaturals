'use client';
import { useState } from 'react';

export default function RitualStep() {
  const [activeTab, setActiveTab] = useState('morning');

  const routines = {
    morning: [
      { step: '01 / Cleanse', title: 'Purifying Botanical Gel', desc: 'Gentle reset to clear surface impurities without stripping moisture.' },
      { step: '02 / Infuse', title: 'Revitalizing Vitamin C Serum', desc: 'Shields skin barrier from environmental stressors and oxidative damage.' },
      { step: '03 / Seal', title: 'Barrier Hydration Fluid', desc: 'Locks in deep botanical hydration for an all-day luminous finish.' },
    ],
    evening: [
      { step: '01 / Melt', title: 'Deep Cleansing Oil', desc: 'Dissolves daily buildup, SPF, and urban micro-particles effortlessly.' },
      { step: '02 / Repair', title: 'Night Renewal Elixir', desc: 'Active cold-pressed oils working overnight to regenerate cellular structure.' },
    ],
  };

  return (
    <section className="py-28 bg-[#F2EFE9] px-6 lg:px-12 border-b border-stone-200/80">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 block mb-2">
          Daily Ceremonies
        </span>
        <h2 className="text-3xl md:text-4xl font-light uppercase tracking-wide text-stone-900 mb-8">
          The Mindful Routine
        </h2>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('morning')}
            className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-bold transition-all ${
              activeTab === 'morning' ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 border border-stone-300'
            }`}
          >
            Morning Ritual
          </button>
          <button
            onClick={() => setActiveTab('evening')}
            className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-bold transition-all ${
              activeTab === 'evening' ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 border border-stone-300'
            }`}
          >
            Evening Ritual
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {routines[activeTab].map((item, idx) => (
            <div key={idx} className="bg-white p-8 border border-stone-200/60 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-stone-400 block mb-4">{item.step}</span>
                <h3 className="text-base font-normal text-stone-900 mb-2">{item.title}</h3>
                <p className="text-xs text-stone-600 font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}