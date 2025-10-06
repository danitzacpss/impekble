interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: "white" | "slate";
}

export default function Section({ id, className = "", children, background = "white" }: SectionProps) {
  const bgClass = background === "slate" ? "bg-slate-50" : "bg-white";

  return (
    <section id={id} className={`py-16 md:py-24 ${bgClass} ${className}`}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
