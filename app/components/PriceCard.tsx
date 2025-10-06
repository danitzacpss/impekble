import { PricingPlan } from "@/app/content/pricing";

export default function PriceCard({ plan }: { plan: PricingPlan }) {
  return (
    <div className={`group relative rounded-3xl p-10 transition-all duration-500 hover:-translate-y-2 ${
      plan.highlighted
        ? "bg-gradient-brand text-white shadow-glow-lg scale-105 border-2 border-white/20"
        : "bg-white shadow-card hover:shadow-card-hover border-2 border-primary-100 hover:border-primary-200"
    }`}>
      {/* Popular badge */}
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-white text-primary-600 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            ⭐ Más Popular
          </span>
        </div>
      )}

      {/* Decorative gradient */}
      {!plan.highlighted && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/0 to-primary-600/0 group-hover:from-accent-500/5 group-hover:to-primary-600/5 transition-all duration-500 rounded-3xl"></div>
      )}

      {/* Plan name */}
      <h3 className={`relative text-3xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
        {plan.name}
      </h3>

      {/* Divider */}
      <div className={`relative h-1 w-16 rounded-full mb-8 ${
        plan.highlighted ? "bg-white/30" : "bg-gradient-brand"
      }`}></div>

      {/* Features */}
      <ul className="relative space-y-4 mb-10">
        {plan.features.map((feature, index) => (
          <li key={index} className={`flex items-start ${plan.highlighted ? "text-white/95" : "text-slate-700"}`}>
            <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
              plan.highlighted ? "bg-white/20" : "bg-primary-100"
            }`}>
              <svg className={`w-4 h-4 ${plan.highlighted ? "text-white" : "text-primary-600"}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-base leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button className={`relative w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 overflow-hidden group/btn ${
        plan.highlighted
          ? "bg-white text-primary-600 hover:bg-slate-50 shadow-lg hover:shadow-xl hover:scale-105"
          : "bg-gradient-brand text-white hover:shadow-glow hover:scale-105"
      }`}>
        <span className="relative z-10">{plan.cta}</span>
        {!plan.highlighted && (
          <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity"></div>
        )}
      </button>

      {/* Decorative elements for non-highlighted */}
      {!plan.highlighted && (
        <>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-700 -z-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-primary-600 to-accent-400 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-700 -z-10"></div>
        </>
      )}
    </div>
  );
}
