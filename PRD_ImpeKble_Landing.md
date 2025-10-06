# **PRD — Landing “ImpeKble” (limpieza para Airbnb / renta corta)**

## **1\) Objetivo**

Crear una **single-page** responsiva en **Next.js \+ TailwindCSS** que concentre lo más importante de las páginas “Home, Productos, Soluciones, Precios, Empresa y Contacto”. El header usa anclas y **scroll suave** a secciones de la misma vista.

## **2\) Alcance**

* 1 sola página (`/`) con secciones: **Hero, Logos, Productos (features), Soluciones (use cases), Precios, Empresa (valores \+ misión), Demo/CTA, FAQs (breve), Contacto, Footer**.

* Diseño sobrio, **degradés azules-morado**, bordes `rounded-2xl`, sombras suaves, **cards** limpias, **máximo 9 bloques** de contenido.

* Idioma: **español**.

* Sin panel administrador ni back-end; formularios **simulados** (console log).

## **3\) Navegación (header con anclas)**

* Logo izquierda (SVG), menú derecha:

  * **Productos** → `#productos`

  * **Soluciones** → `#soluciones`

  * **Precios** → `#precios`

  * **Recursos** (oculto en mobile, ancla a FAQs) → `#faqs`

  * **Empresa** → `#empresa`

  * **Integraciones** (ancla a logos) → `#integraciones`

  * **Contacto** → `#contacto`

* Botón destacado: **Ver demo** (scroll a `#cta`).

## **4\) Paleta & tipografía**

* **Colores base**:

  * Primario: `#2563EB` (blue-600)

  * Secundario: `#7C3AED` (violet-600)

  * Gradiente principal: `bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600`

  * Fondo secciones claras: `#F8FAFC` (slate-50)

  * Texto: slate-900 / slate-600

* **Fuente**: Inter o Plus Jakarta Sans (Google Fonts).

## **5\) Secciones y contenido (con textos literales imprescindibles)**

### **5.1 HERO (`#hero`)**

* Claim (literal):

  * **“Gestión inteligente de limpieza y lavandería en renta corta”**

  * Subhead (literal): **“Asigna tareas, exige evidencia, mide calidad y paga comisiones, todo desde un solo panel”**

* CTA primario: **Ver demo** (→ `#cta`)

* CTA secundario: **Empezar prueba** (→ `#precios`)

* Lado derecho: mockup móvil/desktop (imagen estática; no slider).

### **5.2 Integraciones / Logos (`#integraciones`)**

* Texto breve: *Conectados al ecosistema de la renta corta.*

* Logos con hover: **Airbnb, Booking.com, Vrbo**.

### **5.3 Productos — Features clave (`#productos`)**

Cards (6 máximo) con título \+ 1 frase (recortada de tus pantallas).  
 **Usar literalmente los fragmentos esenciales siguientes:**

1. **Dashboards**  
    *“KPIs operativos, comparativas por ciudad/cliente/equipo, costos por estadía y proyección de dotación. Descargas y API de lecturas.”*

2. **Teams App**  
    *“Checklists por ambiente (habilitación, baño, cocina, living), fotos/video antes-después, inicio/fin por QR, geotag y tiempos. Modo offline y subida diferida. Evidencias obligatorias.”*

3. **Quality Hub**  
    *“Plan de muestreos, inspecciones, score de calidad, retrabajos y evidencias. Alertas automáticas y escalamiento a supervisor.”*

4. **Laundry Mesh**  
    *“Órdenes de lavado, lotes y mermas; empaquetado por propiedad y rotación ‘3-set’; consumo por estadía; stock mínimo por bodega.”*

5. **Pay Rules**  
    *“Si Score ≥ 90 y TAT ≤ SLA → bono $X*; penalidad por retrabajo, topeos y mínimas. Wallets por rol; liquidaciones quincenales/mensuales; exportes contables.”\*

6. **Connectors & API / Orchestrator** (combinar en una card si hace falta espacio)

   * *“ICal/PMS, Contabilidad, mensajería, smart locks. Webhooks estándar y ejemplos end-to-end (reserva → orden → evidencia → liquidación → payout).”*

   * *“Calendario operativo con ventanas de check-in/out, arrastre de turnos, cobertura por zonas y capacidad. Reprogramar ante incidencias y colas de prioridad.”*

Nota de UX: máximo 2 líneas por descripción en desktop; 3 en mobile. Íconos simples (outline).

### **5.4 Soluciones — Use cases (`#soluciones`)**

Grid 2×3 con overlay sutil. Títulos literales cortos:

* **Administradores de renta corta** — *“Operaciones en campo listas para sostener tu crecimiento.”*  
* **Empresas de limpieza** — *“Escala con control y controla la calidad real.”*  
* **Franquicias** — *“Operaciones en tiempo real para 5 estrellas constantes.”*  
* **Cleaners (Proveedores)** — *“App simple para recibir tareas, subir evidencias y cobrar sin fricción.”*  
* **Residencial (Property Managers)** — *“Mantenimiento programado y comunicación con residentes/propietarios, órdenes, checklists y reportes.”*  
* **Hoteles & Aparts** — *“Housekeeping flexible sin aumentar nóminas.”*

### **5.5 Precios (`#precios`)**

Headline (literal): **“Planes simples para comenzar a escalar”**  
 Sub (literal): **“Precios en USD. Impuestos/locales se aplican al pagar.”**

Tres cartas:

* **Starter**

  * *“Hasta N propiedades”*  
  * *“Checklists y evidencias”*  
  * *“Reportes básicos”*  
  * *“Soporte email”*

  * CTA: **Empezar prueba**

* **Pro**

  * *“QA avanzado, Laundry Mesh e inventario”*

  * *“Pay Rules”*

  * *“GuestComms \+ GuestGuide”*

  * *“Soporte prioritario”*

  * *“Integraciones”*

  * CTA: **Empezar prueba**

* **Enterprise/Hotel**

  * *“SSO, SSO contractual, sandbox”*

  * *“API ampliada”*

  * *“Preventivo/Safety avanzado”*

  * *“Soporte dedicado”*

  * CTA: **Empezar prueba**

**Box de Add-ons (literal completo):**  
 \*“Adds-on  
 Payouts (onboarding outopay/buk/instant)  
 Franchise OS (White label por territorio)

Los clientes gestionan su personal y proveedores. Payouts sujeto a país/moneda; los pagos son orquestados por el cliente mediante cuentas conectadas.”\*

**Sello (literal):** **“Impekkble es software.”**  
 *(mantener ortografía tal cual aparece en tu mockup)*

### **5.6 Empresa (`#empresa`)**

* **Nuestros valores** (solo títulos): **Velocidad · Trazabilidad · Calidad · Simplicidad**

* **Misión (frase literal, resumida)**:  
   *“En ImpeKble, nuestra misión es transformar la manera en que se gestionan los servicios de limpieza y mantenimiento a través de la tecnología.”*

* Foto de equipo (opcional; 1 imagen, ancho contenido).

### **5.7 CTA / Demo (`#cta`)**

* Card centrada con gradiente:  
   Título: **“Todo lo que necesitas para que la operación corra sola.”**  
   Sub: *“Un panel para planificar, ejecutar, auditar y pagar por desempeño con evidencias en cada estadía.”*  
   Botones: **Ver demo** / **Hablar con ventas**

### **5.8 FAQs breves (`#faqs`)**

* ### **¿Impekble presta servicios de limpieza o lavandería?**

  No. Impekble es software. Puedes operar con tu propio equipo o partners.

* ### **¿Puedo pagar a mi equipo desde Impekble?**

  Sí, con Payouts (add-on) puedes orquestar pagos por tarea o en lote mediante cuentas conectadas compatibles.

* ### **¿Cómo funciona el pago por desempeño?**

  Con Pay Rules defines comisiones, bonos y penalidades basadas en SLA/Score/Tiempos.  
   Las reglas se aplican al cerrar la orden.

* ### **¿Se integra con mi PMS o cerraduras?**

  Sí. Ofrecemos iCal y conectores; revisa nuestra página de Integraciones.

* ### **¿Cuánto tardo en empezar?**

  En minutos puedes importar propiedades y definir SLAs/reglas.  
   Agenda una demo para guía asistida.

### **5.9 Contacto (`#contacto`)**

Formulario compacto (una columna en mobile, 2 en desktop):

* **Nombre**, **Apellido**, **Email**, **Número de teléfono**, **Ciudad**, **País**, **Mensaje**

* Checkbox (literal corto): *“Acepto los términos.”*

* Botón: **Enviar**

**Acciones:** onSubmit → `console.log(formData)` \+ toast “Enviado”. No envío real.

### **5.10 Footer**

* Logo \+ “Nota legal” (texto breve del mock: **“ImpeKble es software; no presta servicios de limpieza, lavandería o mantenimiento ni contrata personal…”** — resumir a 2 líneas).

* Columnas con enlaces (solo los principales, para no alargar):  
   **Producto**: Dashboards, Teams App, Laundry Mesh, Pay Rules, Orchestrator  
   **Soluciones**: Administradores, Hoteles & Aparts, Empresas de limpieza  
   **Empresa**: ¿Quiénes somos?, Contacto  
   **Legal**: Términos del servicio, Privacidad

* Íconos sociales: IG, FB, LinkedIn.

---

## **6\) Comportamiento e Interacciones**

* **Scroll suave** al clicar en el menú.

* **Header sticky** con blur (`backdrop-blur-md`) y fondo semitransparente.

* **Hover states** en cards y botones (elevación y sutil escala).

* **Acordeón** en FAQs.

* **Validación** simple en formulario (campos requeridos, email válido).

## **7\) Accesibilidad**

* Contraste AA, `aria-*` en acordeón, `alt` en imágenes, foco visible, semántica correcta (`<nav>`, `<main>`, `<section>`).

## **8\) SEO / Meta**

* `<title>`: “ImpeKble — Gestión de limpieza y lavandería para renta corta”

* Meta descrip.: “Planifica, ejecuta y paga por desempeño con evidencias. Integrado con Airbnb, Booking y Vrbo.”

* OG tags \+ favicon.

## **9\) Performance**

* Imágenes optimizadas con `next/image`.

* Carga diferida de secciones pesadas.

* Sin librerías de UI externas (solo Tailwind).

## **10\) Estructura técnica (App Router)**

`/app`

  `/components`

    `Header.tsx`

    `Section.tsx        // wrapper con anchura y paddings consistentes`

    `ProductCard.tsx`

    `SolutionCard.tsx`

    `PriceCard.tsx`

    `FAQItem.tsx`

    `ContactForm.tsx`

    `Footer.tsx`

  `/sections`

    `Hero.tsx`

    `Logos.tsx`

    `Products.tsx`

    `Solutions.tsx`

    `Pricing.tsx`

    `About.tsx`

    `CTA.tsx`

    `FAQs.tsx`

    `Contact.tsx`

  `/content`

    `products.ts        // textos literales de features`

    `solutions.ts`

    `pricing.ts`

    `faqs.ts`

    `company.ts`

  `page.tsx`

  `globals.css          // Tailwind + variables de gradiente`

## **11\) Tailwind tokens sugeridos**

* `container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`

* `shadow-lg/xl`, `rounded-2xl`, `ring-1 ring-black/5`

* Botón primario: `bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:brightness-110`

* Card: `bg-white/70 backdrop-blur border border-white/40`

## **12\) Contenido mínimo (copiar tal cual donde indique “literal”)**

Pegar **sin cambiar**:

* “Construimos la capa operativa de la renta corta.”

* “Nuestro objetivo es que la preparación de propiedades sea predecible y medible como el software.”

* “Planes simples para comenzar a escalar”

* “Precios en USD. Impuestos/locales se aplican al pagar.”

* **Bullets** de Starter/Pro/Enterprise (como arriba).

* **Adds-on** (bloque literal completo).

* “Impekble es software.”

* Valores: Velocidad · Trazabilidad · Calidad · Simplicidad

* Misión resumida (frase literal indicada).

* Descripciones de **Dashboards**, **Teams App**, **Quality Hub**, **Laundry Mesh**, **Pay Rules**, **Connectors & API / Orchestrator** (tal como están arriba).

## **13\) Criterios de aceptación**

* Navegación con anclas funcional y **scroll suave**.

* Hero muestra **dos frases literales** y CTAs.

* Sección **Productos** con 4–6 cards usando textos **literales**.

* Sección **Soluciones** con 4 tiles.

* **Precios** con 3 planes \+ **Adds-on** literal y sello “Impekkble es software.”

* **Empresa** con valores y frase de misión literal.

* **FAQs** (≥3) y **Contacto** funcional (console log \+ validación).

* Diseño limpio, moderno, con gradiente azul-morado, sin vista interminable.

* Lighthouse ≥ 90 en Performance y A11y en desktop.

