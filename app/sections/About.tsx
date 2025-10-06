"use client";

import Section from "@/app/components/Section";
import { companyValues, companyMission } from "@/app/content/company";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <Section id="empresa" background="slate" className="relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.3) 2px, transparent 2px), linear-gradient(90deg, rgba(37, 99, 235, 0.3) 2px, transparent 2px)', backgroundSize: '60px 60px'}}></div>
      </div>

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6">
            <span className="px-5 py-2 bg-white text-primary-700 rounded-full text-sm font-bold border-2 border-primary-200 shadow-lg">
              🏢 Nuestra Empresa
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-900 via-primary-600 to-accent-600 bg-clip-text text-transparent">
              Empresa
            </span>
          </h2>

          {/* Decorative line */}
          <div className="flex justify-center mt-8">
            <div className="h-1 w-24 bg-gradient-brand rounded-full"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-12">
          <h3 className={`text-2xl font-bold text-slate-900 mb-8 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '100ms' }}>Nuestros valores</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companyValues.map((value, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-700 hover:-translate-y-2 border-2 border-primary-100/50 hover:border-primary-200 text-center relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${200 + index * 75}ms` }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500/0 to-primary-600/0 group-hover:from-accent-500/5 group-hover:to-primary-600/5 transition-all duration-500 rounded-2xl"></div>

                {/* Icon */}
                <div className="relative w-14 h-14 bg-gradient-to-br from-accent-100 to-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />}
                    {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />}
                    {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />}
                    {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />}
                  </svg>
                </div>

                {/* Value text */}
                <p className="relative text-lg font-bold text-slate-900 group-hover:text-primary-700 transition-colors">
                  {value}
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-brand transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <div className={`bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-10 md:p-12 shadow-card-hover border-2 border-primary-100/50 relative overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '500ms' }}>
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-10 blur-3xl"></div>

          <div className="relative">
            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-brand rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
              Nuestra misión
            </h3>

            <p className="text-slate-700 text-lg md:text-xl leading-relaxed text-center max-w-3xl mx-auto">
              {companyMission}
            </p>

            {/* Decorative dots */}
            <div className="flex justify-center gap-2 mt-8">
              <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
              <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
              <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
