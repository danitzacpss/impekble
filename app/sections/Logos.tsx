"use client";

import Section from "@/app/components/Section";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Logos() {
  const { ref, isVisible } = useScrollAnimation();
  const logos = [
    {
      name: "Airbnb",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
      height: "h-12"
    },
    {
      name: "Booking.com",
      logo: "/booking-logo.webp",
      height: "h-12"
    },
    {
      name: "Vrbo",
      logo: "/vrbo-logo.png",
      height: "h-16"
    }
  ];

  return (
    <Section id="integraciones" background="slate">
      <div className="text-center" ref={ref}>
        <div className={`inline-block mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200">
            🔗 Integraciones
          </span>
        </div>
        <p className={`text-slate-700 text-xl font-semibold mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '100ms' }}>
          Conectados al ecosistema de la renta corta.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((item, index) => (
            <div
              key={item.name}
              className={`group relative bg-white px-12 py-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-700 hover:-translate-y-2 border border-primary-100/50 hover:border-primary-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/0 to-primary-600/0 group-hover:from-accent-500/5 group-hover:to-primary-600/5 transition-all duration-500 rounded-2xl"></div>

              <img
                src={item.logo}
                alt={item.name}
                className={`${item.height} w-auto relative transition-all duration-300 group-hover:scale-110`}
              />

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-brand transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
