import { Solution } from "@/app/content/solutions";
import Image from "next/image";

export default function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      {/* Image with text overlay */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={solution.image}
          alt={solution.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/50 to-transparent"></div>

        {/* Content overlay */}
        <div className="absolute inset-0 p-6 flex flex-col justify-center items-start text-white">
          <h3 className="text-2xl font-bold mb-3 drop-shadow-lg">
            {solution.title}
          </h3>
          <p className="text-sm leading-relaxed drop-shadow-md">
            {solution.description}
          </p>
        </div>
      </div>
    </div>
  );
}
