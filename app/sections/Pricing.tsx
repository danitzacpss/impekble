"use client";

import Section from "@/app/components/Section";
import PriceCard from "@/app/components/PriceCard";
import { pricingPlans, pricingAddons, pricingSeal } from "@/app/content/pricing";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="precios" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl opacity-5 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-5 -z-10"></div>

      <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} ref={ref}>
        <div className="inline-block mb-6">
          <span className="px-5 py-2 bg-gradient-to-r from-accent-100 to-primary-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200 shadow-sm">
            💎 Precios Transparentes
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-accent-600 bg-clip-text text-transparent">
            Planes simples para comenzar a escalar
          </span>
        </h2>
        <p className="text-lg md:text-xl text-slate-600">
          Precios en USD. Impuestos/locales se aplican al pagar.
        </p>

        {/* Decorative line */}
        <div className="flex justify-center mt-8">
          <div className="h-1 w-24 bg-gradient-brand rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <PriceCard plan={plan} />
          </div>
        ))}
      </div>

      {/* Add-ons card */}
      <div className={`max-w-4xl mx-auto bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-10 border-2 border-primary-100/50 shadow-card mb-8 relative overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '300ms' }}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-5 blur-3xl"></div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-100 to-primary-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Add-ons Disponibles</h3>
          </div>
          <p className="text-slate-700 whitespace-pre-line leading-relaxed">{pricingAddons}</p>
        </div>
      </div>

      {/* Seal */}
      <div className="text-center">
        <div className={`inline-block bg-gradient-brand text-white px-8 py-4 rounded-2xl shadow-glow transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '400ms' }}>
          <p className="text-lg font-bold">{pricingSeal}</p>
        </div>
      </div>
    </Section>
  );
}
