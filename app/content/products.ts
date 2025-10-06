export interface Product {
  title: string;
  description: string;
  icon: string;
}

export const products: Product[] = [
  {
    title: "Dashboards",
    description: "KPIs operativos, comparativas por ciudad/cliente/equipo, costos por estadía y proyección de dotación. Descargas y API de lecturas.",
    icon: "📊"
  },
  {
    title: "Teams App",
    description: "Checklists por ambiente (habilitación, baño, cocina, living), fotos/video antes-después, inicio/fin por QR, geotag y tiempos. Modo offline y subida diferida. Evidencias obligatorias.",
    icon: "📱"
  },
  {
    title: "Quality Hub",
    description: "Plan de muestreos, inspecciones, score de calidad, retrabajos y evidencias. Alertas automáticas y escalamiento a supervisor.",
    icon: "✓"
  },
  {
    title: "Laundry Mesh",
    description: "Órdenes de lavado, lotes y mermas; empaquetado por propiedad y rotación '3-set'; consumo por estadía; stock mínimo por bodega.",
    icon: "🧺"
  },
  {
    title: "Pay Rules",
    description: "Si Score ≥ 90 y TAT ≤ SLA → bono $X; penalidad por retrabajo, topeos y mínimas. Wallets por rol; liquidaciones quincenales/mensuales; exportes contables.",
    icon: "💰"
  },
  {
    title: "Connectors & Orchestrator",
    description: "ICal/PMS, Contabilidad, mensajería, smart locks. Webhooks estándar y ejemplos end-to-end. Calendario operativo con ventanas de check-in/out, arrastre de turnos, cobertura por zonas.",
    icon: "🔗"
  }
];
