"use client";

import { useState } from "react";
import { FAQ } from "@/app/content/faqs";

export default function FAQItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`group relative bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
      isOpen ? "border-primary-300 shadow-card-hover" : "border-primary-100/50 shadow-card hover:border-primary-200"
    }`}>
      {/* Gradient overlay when open */}
      {isOpen && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-primary-600/5 pointer-events-none"></div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-full px-8 py-6 text-left flex justify-between items-center transition-colors"
        aria-expanded={isOpen}
      >
        <h3 className={`text-lg md:text-xl font-bold pr-6 transition-colors ${
          isOpen ? "text-primary-700" : "text-slate-900 group-hover:text-primary-600"
        }`}>
          {faq.question}
        </h3>

        {/* Icon container */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-gradient-brand rotate-180" : "bg-primary-100 group-hover:bg-primary-200"
        }`}>
          <svg
            className={`w-5 h-5 transition-colors ${
              isOpen ? "text-white" : "text-primary-600"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Answer with animation */}
      <div className={`overflow-hidden transition-all duration-300 ${
        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="relative px-8 pb-6 pt-2">
          <div className="pl-4 border-l-4 border-gradient-brand">
            <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className={`h-1 bg-gradient-brand transform transition-all duration-500 ${
        isOpen ? "scale-x-100" : "scale-x-0"
      } origin-left`}></div>
    </div>
  );
}
