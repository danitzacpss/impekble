"use client";

import Section from "@/app/components/Section";
import ProductCard from "@/app/components/ProductCard";
import { products } from "@/app/content/products";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Products() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="productos" className="relative overflow-hidden">
      <div ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl opacity-5 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-5 -z-10"></div>

      <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="inline-block mb-6">
          <span className="px-5 py-2 bg-gradient-to-r from-accent-100 to-primary-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200 shadow-sm">
            🚀 Suite Completa
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-accent-600 bg-clip-text text-transparent">
            Productos
          </span>
        </h2>
        <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Herramientas diseñadas para optimizar cada aspecto de tus operaciones
        </p>

        {/* Decorative line */}
        <div className="flex justify-center mt-8">
          <div className="h-1 w-24 bg-gradient-brand rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      </div>
    </Section>
  );
}
