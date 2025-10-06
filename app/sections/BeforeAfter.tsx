"use client";

import { useState } from "react";
import Image from "next/image";
import Section from "@/app/components/Section";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const { ref, isVisible } = useScrollAnimation();

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const clipValue = 100 - sliderPosition;

  return (
    <Section id="antes-despues" background="white" className="relative overflow-hidden">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-white text-blue-700 rounded-full text-sm font-bold border-2 border-blue-200 shadow-lg">
              ✨ Resultados Impekbles
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-900 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Antes y Después
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Calidad que habla por sí sola
          </p>
        </div>

        <div className={`relative w-full aspect-[3/4] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-900 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '200ms' }}>
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/before-after-hero.png"
              alt="Despues de limpieza"
              fill
              sizes="100vw"
              className="object-cover object-center"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>

          <div
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: `inset(0 ${clipValue}% 0 0)` }}
          >
            <Image
              src="/before-after-hero.png"
              alt="Antes de limpieza"
              fill
              sizes="100vw"
              className="object-cover object-center"
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />

          <div className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg font-bold backdrop-blur-sm">
            DESPUES
          </div>
          <div className="absolute top-4 right-4 bg-black/50 text-white px-4 py-2 rounded-lg font-bold backdrop-blur-sm">
            ANTES
          </div>
        </div>
      </div>
    </Section>
  );
}
