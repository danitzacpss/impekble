"use client";

import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "Productos", href: "#productos" },
    { label: "Soluciones", href: "#soluciones" },
    { label: "Precios", href: "#precios" },
    { label: "Recursos", href: "#faqs", hiddenOnMobile: true },
    { label: "Empresa", href: "#empresa" },
    { label: "Integraciones", href: "#integraciones" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-50/95 via-indigo-50/95 to-blue-100/95 backdrop-blur-md border-b border-blue-200/30 shadow-sm">
      <nav className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#hero" className="flex items-center group">
              <img
                src="/logo.png"
                alt="ImpeKble - Cleaning for Superhosts"
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {menuItems.map((item) => (
              !item.hiddenOnMobile && (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative text-slate-700 hover:text-blue-600 transition-colors text-sm font-semibold group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300 rounded-full"></span>
                </a>
              )
            ))}
            <a
              href="#cta"
              className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Ver demo
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-blue-100 transition-colors"
            aria-label="Abrir menú"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-6 space-y-2 animate-fade-in bg-white/80 backdrop-blur-lg rounded-2xl mt-2 px-4 shadow-lg">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-slate-700 hover:bg-blue-100 rounded-xl text-sm font-semibold transition-all"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setIsMenuOpen(false)}
              className="block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-bold text-center hover:shadow-lg transition-all"
            >
              Ver demo
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
