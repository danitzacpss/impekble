export interface Solution {
  title: string;
  description: string;
  image: string;
}

export const solutions: Solution[] = [
  {
    title: "Administradores de renta corta",
    description: "Operaciones en campo listas para sostener tu crecimiento.",
    image: "/solution-renta-corta.png"
  },
  {
    title: "Empresas de limpieza",
    description: "Escala con control y controla la calidad real.",
    image: "/solution-empresas-limpieza.png"
  },
  {
    title: "Franquicias",
    description: "Operaciones en tiempo real para 5 estrellas constantes.",
    image: "/solution-franquicias.png"
  },
  {
    title: "Cleaners (Proveedores)",
    description: "App simple para recibir tareas, subir evidencias y cobrar sin fricción.",
    image: "/solution-cleaners.png"
  },
  {
    title: "Residencial (Property Managers)",
    description: "Mantenimiento programado y comunicación con residentes/propietarios, órdenes, checklists y reportes.",
    image: "/solution-residencial.png"
  },
  {
    title: "Hoteles & Aparts",
    description: "Housekeeping flexible sin aumentar nóminas.",
    image: "/solution-hoteles.png"
  }
];
