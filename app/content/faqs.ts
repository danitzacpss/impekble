export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "¿Impekble presta servicios de limpieza o lavandería?",
    answer: "No. Impekble es software. Puedes operar con tu propio equipo o partners."
  },
  {
    question: "¿Puedo pagar a mi equipo desde Impekble?",
    answer: "Sí, con Payouts (add-on) puedes orquestar pagos por tarea o en lote mediante cuentas conectadas compatibles."
  },
  {
    question: "¿Cómo funciona el pago por desempeño?",
    answer: "Con Pay Rules defines comisiones, bonos y penalidades basadas en SLA/Score/Tiempos. Las reglas se aplican al cerrar la orden."
  },
  {
    question: "¿Se integra con mi PMS o cerraduras?",
    answer: "Sí. Ofrecemos iCal y conectores; revisa nuestra página de Integraciones."
  },
  {
    question: "¿Cuánto tardo en empezar?",
    answer: "En minutos puedes importar propiedades y definir SLAs/reglas. Agenda una demo para guía asistida."
  }
];
