"use client";

import Section from "@/app/components/Section";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function CTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="cta" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-10 -z-10"></div>

      <div className={`relative bg-gradient-brand rounded-3xl p-16 md:p-20 text-center text-white shadow-glow-lg overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} ref={ref}>
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px'}}></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="inline-block mb-6">
            <span className="px-5 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold border border-white/30">
              ⚡ Transforma tu operación
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Todo lo que necesitas para que la operación corra sola.
          </h2>

          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white/95 leading-relaxed">
            Un panel para planificar, ejecutar, auditar y pagar por desempeño con evidencias en cada estadía.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#contacto"
              className="group relative bg-white text-primary-600 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span className="relative z-10">Ver demo</span>
            </a>
            <a
              href="#contacto"
              className="group relative bg-white/10 backdrop-blur-md border-2 border-white/50 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">Hablar con ventas</span>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-10 border-t border-white/20 flex flex-wrap justify-center gap-8 text-white/90">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-semibold">Sin compromiso</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-semibold">Configuración en minutos</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-semibold">Soporte experto</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
