export interface PricingPlan {
  name: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    features: [
      "Hasta N propiedades",
      "Checklists y evidencias",
      "Reportes básicos",
      "Soporte email"
    ],
    cta: "Empezar prueba"
  },
  {
    name: "Pro",
    features: [
      "QA avanzado, Laundry Mesh e inventario",
      "Pay Rules",
      "GuestComms + GuestGuide",
      "Soporte prioritario",
      "Integraciones"
    ],
    cta: "Empezar prueba",
    highlighted: true
  },
  {
    name: "Enterprise/Hotel",
    features: [
      "SSO, SSO contractual, sandbox",
      "API ampliada",
      "Preventivo/Safety avanzado",
      "Soporte dedicado"
    ],
    cta: "Empezar prueba"
  }
];

export const pricingAddons = `Adds-on
Payouts (onboarding outopay/buk/instant)
Franchise OS (White label por territorio)

Los clientes gestionan su personal y proveedores. Payouts sujeto a país/moneda; los pagos son orquestados por el cliente mediante cuentas conectadas.`;

export const pricingSeal = "Impekkble es software.";
