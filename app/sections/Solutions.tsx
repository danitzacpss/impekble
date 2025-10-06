import Section from "@/app/components/Section";
import SolutionCard from "@/app/components/SolutionCard";
import { solutions } from "@/app/content/solutions";

export default function Solutions() {
  return (
    <Section id="soluciones" background="slate" className="relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.3) 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
      </div>

      <div className="relative text-center mb-12">
        <div className="inline-block mb-4">
          <span className="px-4 py-2 bg-white text-blue-700 rounded-full text-sm font-bold border-2 border-blue-200 shadow-lg">
            💼 Para Cada Industria
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-900 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Soluciones
          </span>
        </h2>
        <p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
          Adaptadas a tu modelo de negocio
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {solutions.map((solution, index) => (
          <SolutionCard key={index} solution={solution} />
        ))}
      </div>
    </Section>
  );
}
