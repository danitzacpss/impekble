"use client";

import Section from "@/app/components/Section";
import ContactForm from "@/app/components/ContactForm";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="contacto" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl opacity-10 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-10 -z-10"></div>

      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6">
            <span className="px-5 py-2 bg-gradient-to-r from-accent-100 to-primary-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200 shadow-sm">
              💬 Hablemos
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-accent-600 bg-clip-text text-transparent">
              Contacto
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto">
            Cuéntanos sobre tu operación
          </p>

          {/* Decorative line */}
          <div className="flex justify-center mt-8">
            <div className="h-1 w-24 bg-gradient-brand rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Info cards */}
          <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '100ms' }}>
            <div className="bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-8 shadow-card border-2 border-primary-100/50 relative overflow-hidden group hover:shadow-card-hover transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-500"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-100 to-primary-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Email</h3>
                <p className="text-slate-600">Respuesta en menos de 24 horas</p>
                <p className="text-primary-600 font-semibold mt-3">contacto@impekble.cl</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-8 shadow-card border-2 border-primary-100/50 relative overflow-hidden group hover:shadow-card-hover transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-500"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-100 to-primary-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Horario</h3>
                <p className="text-slate-600">Lunes a Viernes</p>
                <p className="text-primary-600 font-semibold mt-3">9:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div className="bg-gradient-brand rounded-3xl p-8 shadow-glow text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Respuesta rápida</h3>
                <p className="text-white/90">Agenda una demo y conoce la plataforma en 30 minutos</p>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
