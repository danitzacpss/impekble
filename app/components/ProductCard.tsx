import { Product } from "@/app/content/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-500 border border-primary-100/50 hover:border-primary-200 overflow-hidden hover:-translate-y-2">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-500/0 to-primary-600/0 group-hover:from-accent-500/5 group-hover:to-primary-600/5 transition-all duration-500 rounded-3xl"></div>

      {/* Icon container with gradient background */}
      <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-100 to-primary-100 rounded-2xl group-hover:scale-110 transition-transform duration-500 shadow-lg">
        <div className="text-4xl">{product.icon}</div>
      </div>

      {/* Title with gradient on hover */}
      <h3 className="relative text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">
        {product.title}
      </h3>

      {/* Description */}
      <p className="relative text-slate-600 leading-relaxed">
        {product.description}
      </p>

      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-all duration-500 -z-10"></div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-brand transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full"></div>
    </div>
  );
}
