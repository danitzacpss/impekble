"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    ciudad: "",
    pais: "",
    mensaje: "",
    aceptaTerminos: false,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Datos del formulario:", formData);
    alert("Enviado");
    setFormData({
      nombre: "",
      apellido: "",
      email: "",
      telefono: "",
      ciudad: "",
      pais: "",
      mensaje: "",
      aceptaTerminos: false,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-card-hover p-10 border-2 border-primary-100/50 overflow-hidden">
      {/* Gradient decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent-400 to-primary-600 rounded-full opacity-5 blur-3xl -z-10"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="nombre" className="block text-sm font-bold text-slate-700 mb-2">
            Nombre
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="Juan"
          />
        </div>
        <div>
          <label htmlFor="apellido" className="block text-sm font-bold text-slate-700 mb-2">
            Apellido
          </label>
          <input
            type="text"
            id="apellido"
            name="apellido"
            required
            value={formData.apellido}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="Pérez"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="juan@empresa.com"
          />
        </div>
        <div>
          <label htmlFor="telefono" className="block text-sm font-bold text-slate-700 mb-2">
            Número de teléfono
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            required
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="+52 123 456 7890"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="ciudad" className="block text-sm font-bold text-slate-700 mb-2">
            Ciudad
          </label>
          <input
            type="text"
            id="ciudad"
            name="ciudad"
            required
            value={formData.ciudad}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="Ciudad de México"
          />
        </div>
        <div>
          <label htmlFor="pais" className="block text-sm font-bold text-slate-700 mb-2">
            País
          </label>
          <input
            type="text"
            id="pais"
            name="pais"
            required
            value={formData.pais}
            onChange={handleChange}
            className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200"
            placeholder="México"
          />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="mensaje" className="block text-sm font-bold text-slate-700 mb-2">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          value={formData.mensaje}
          onChange={handleChange}
          className="w-full px-5 py-3 border-2 border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white hover:border-primary-200 resize-none"
          placeholder="Cuéntanos sobre tu operación..."
        />
      </div>

      <div className="mb-8">
        <label className="flex items-start cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input
              type="checkbox"
              name="aceptaTerminos"
              required
              checked={formData.aceptaTerminos}
              onChange={handleChange}
              className="w-5 h-5 border-2 border-primary-300 rounded text-primary-600 focus:ring-2 focus:ring-primary-500 cursor-pointer"
            />
          </div>
          <span className="ml-3 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
            Acepto los términos y condiciones
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="group relative w-full bg-gradient-brand text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-glow hover:shadow-glow-lg hover:scale-105 transition-all duration-300 overflow-hidden"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          Enviar mensaje
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
      </button>
    </form>
  );
}
