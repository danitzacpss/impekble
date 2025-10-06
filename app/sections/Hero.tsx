"use client";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800">
      {/* Radial gradient overlays for depth */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-cyan-400/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-700/40 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-3xl"></div>

      {/* Visible dot pattern */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
        backgroundSize: '25px 25px'
      }}></div>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-block mb-6 animate-fade-in-down">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-semibold border border-white/30">
                Plataforma de gestión inteligente
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
              Gestión <span className="text-blue-200">inteligente</span>
              <br />
              de limpieza y <span className="text-blue-200">lavandería</span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl text-white/90">en renta corta</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-blue-100 mb-8 leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
              Asigna tareas, exige evidencia, mide calidad y paga comisiones, <span className="font-semibold text-white">todo desde un solo panel</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-xl text-base font-semibold hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Ver demo
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="#precios"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-base font-semibold border border-white/30 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                Empezar prueba
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">500+</div>
                <div className="text-xs text-blue-200 mt-1">Propiedades</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">98%</div>
                <div className="text-xs text-blue-200 mt-1">Satisfacción</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">24/7</div>
                <div className="text-xs text-blue-200 mt-1">Soporte</div>
              </div>
            </div>
          </div>

          {/* Right - MacBook mockup */}
          <div className="relative animate-fade-in-right" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
            {/* MacBook */}
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="relative">
                {/* Screen */}
                <div className="relative bg-slate-900 rounded-t-xl p-2 shadow-2xl">
                  <div className="relative bg-black rounded-lg overflow-hidden aspect-[16/10]">
                    <img
                      src="/office.png"
                      alt="ImpeKble Dashboard"
                      className="w-full h-full object-cover"
                    />
                    {/* Mac window buttons */}
                    <div className="absolute top-3 left-3 flex gap-2 z-10">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                </div>
                {/* Base */}
                <div className="h-2 bg-gradient-to-b from-slate-300 to-slate-400 shadow-xl rounded-b-xl"></div>
              </div>

              {/* Feature bullets */}
              <div className="flex flex-wrap gap-4 mt-6 justify-center">
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium border border-white/30">
                  ✓ Control en tiempo real
                </span>
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium border border-white/30">
                  ✓ Evidencias obligatorias
                </span>
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium border border-white/30">
                  ✓ Pago automático
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-20" viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,50 C360,0 1080,100 1440,50 L1440,100 L0,100 Z" fill="#f8fafc"/>
        </svg>
      </div>
    </section>
  );
}
