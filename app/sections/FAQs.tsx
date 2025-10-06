"use client";

import Section from "@/app/components/Section";
import FAQItem from "@/app/components/FAQItem";
import { faqs } from "@/app/content/faqs";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function FAQs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="faqs" background="slate" className="relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(37, 99, 235, 0.4) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
      </div>

      <div className="max-w-4xl mx-auto relative" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6">
            <span className="px-5 py-2 bg-white text-primary-700 rounded-full text-sm font-bold border-2 border-primary-200 shadow-lg">
              ❓ Centro de Ayuda
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-accent-600 bg-clip-text text-transparent">
              Preguntas frecuentes
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Resolvemos tus dudas sobre la plataforma
          </p>

          {/* Decorative line */}
          <div className="flex justify-center mt-8">
            <div className="h-1 w-24 bg-gradient-brand rounded-full"></div>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <FAQItem faq={faq} />
            </div>
          ))}
        </div>

        {/* Call to action footer */}
        <div className={`mt-16 text-center bg-white rounded-3xl p-10 shadow-card border-2 border-primary-100/50 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '500ms' }}>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            ¿Tienes más preguntas?
          </h3>
          <p className="text-slate-600 mb-6">
            Nuestro equipo está listo para ayudarte
          </p>
          <a
            href="#contacto"
            className="inline-block bg-gradient-brand text-white px-8 py-4 rounded-2xl font-bold shadow-glow hover:shadow-glow-lg hover:scale-105 transition-all duration-300"
          >
            Contacta con nosotros
          </a>
        </div>
      </div>
    </Section>
  );
}
