'use client';

import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  User,
  Utensils,
  Leaf,
  CheckCircle,
  AlertCircle,
  Send,
  Loader2 // Importar Loader2 para el estado de carga
} from 'lucide-react';

const RestaurantRegistrationForm = () => {
  const [form, setForm] = useState({
    nombreRestaurante: '',
    ciudad: '',
    nombreContacto: '',
    email: '',
    productosInteres: ''
  });

  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Validaciones básicas antes de enviar
      if (!form.nombreRestaurante || !form.email) {
        throw new Error('Por favor, completa los campos obligatorios.');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        throw new Error('Por favor, ingresa un correo electrónico válido.');
      }

      // Simulación de una API endpoint. Reemplaza con tu URL real.
      const res = await fetch('https://encosecha-backend-1-0.onrender.com/restaurantes/interesados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        // Intentar leer el mensaje de error del backend si está disponible
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error en el envío del formulario.');
      }

      setEnviado(true);
      // Limpiar el formulario solo si el envío fue exitoso
      setForm({
        nombreRestaurante: '',
        ciudad: '',
        nombreContacto: '',
        email: '',
        productosInteres: ''
      });
    } catch (err: any) { // Usar 'any' para capturar errores de tipo desconocido
      setError(err.message || 'Hubo un problema al enviar el formulario. Intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  // Estado de éxito del formulario
  if (enviado) {
    return (
      <section className="bg-white p-10 rounded-3xl shadow-2xl max-w-2xl mx-auto my-20 text-center border-t-4 border-emerald-500 transform transition-transform duration-500 ease-in-out hover:scale-[1.01]">
        <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
          <CheckCircle className="text-white w-10 h-10 animate-bounce-in" /> {/* Animación simple */}
        </div>
        <h2 className="text-3xl font-bold text-emerald-800 mb-3 font-fredoka">
          ¡Gracias por unirte a EnCosecha!
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Tu registro ha sido un éxito. Estamos emocionados de conectar tu cocina con lo mejor de nuestra tierra.
          Te contactaremos pronto para contarte sobre las próximas cosechas.
        </p>
        <button
          className="mt-8 text-emerald-600 font-semibold flex items-center justify-center mx-auto gap-2 group hover:text-emerald-800 transition-colors"
          onClick={() => setEnviado(false)}
        >
          <Leaf className="w-5 h-5 text-emerald-500 group-hover:rotate-12 transition-transform" />
          Registrar otro restaurante
        </button>
      </section>
    );
  }

  // Formulario principal
  return (
    <section id="restaurantes" className="
      bg-white p-10 rounded-3xl shadow-xl max-w-5xl mx-auto my-20
      border border-emerald-100 backdrop-blur-sm
      transform transition-transform duration-500 ease-in-out hover:scale-[1.005]
      relative overflow-hidden
    ">
      {/* Elemento decorativo de fondo */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <Leaf className="w-48 h-48 text-emerald-300 absolute -top-10 -left-10 transform rotate-45" />
        <Utensils className="w-48 h-48 text-green-300 absolute -bottom-10 -right-10 transform -rotate-45" />
      </div>

      <div className="text-center mb-10 relative z-10">
        <h2 className="text-4xl font-extrabold text-emerald-800 font-fredoka mb-3">
          👨‍🍳 ¿Tienes un restaurante?
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
          Invitamos a cocinas conscientes a unirse a nuestro piloto de abastecimiento regenerativo.
          ¡Conecta directamente con el origen de tus ingredientes!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

          {/* Nombre del Restaurante */}
          <div>
            <label htmlFor="nombreRestaurante" className="block text-sm font-semibold text-gray-700 mb-1">
              Nombre del restaurante <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Utensils className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="nombreRestaurante"
                name="nombreRestaurante"
                value={form.nombreRestaurante}
                onChange={handleChange}
                required
                placeholder="Ej. Sazón de la Tierra"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Ciudad */}
          <div>
            <label htmlFor="ciudad" className="block text-sm font-semibold text-gray-700 mb-1">
              Ciudad
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="ciudad"
                name="ciudad"
                value={form.ciudad}
                onChange={handleChange}
                placeholder="Ej. Medellín, Sonsón"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Nombre del Contacto */}
          <div>
            <label htmlFor="nombreContacto" className="block text-sm font-semibold text-gray-700 mb-1">
              Nombre del contacto
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="nombreContacto"
                name="nombreContacto"
                value={form.nombreContacto}
                onChange={handleChange}
                placeholder="Ej. Juan Pérez"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Correo Electrónico */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Correo electrónico <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Ej. tu.correo@ejemplo.com"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Productos de Interés */}
          <div className="md:col-span-2">
            <label htmlFor="productosInteres" className="block text-sm font-semibold text-gray-700 mb-1">
              ¿Qué productos te interesan?
            </label>
            <div className="relative">
              <Leaf className="absolute left-3 top-4 text-gray-400 w-5 h-5" /> {/* Icono en la parte superior del textarea */}
              <textarea
                id="productosInteres"
                name="productosInteres"
                value={form.productosInteres}
                onChange={handleChange}
                rows={3} // Aumentar un poco las filas para más espacio
                placeholder="Ej. Aguacates criollos, hierbas aromáticas, vegetales de temporada..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500 resize-y transition-all placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            type="submit"
            disabled={isLoading}
            className={`
              inline-flex items-center justify-center gap-2
              bg-emerald-600 text-white font-bold px-8 py-3 rounded-xl shadow-md
              hover:bg-emerald-700 transition-all duration-300 ease-in-out
              transform hover:-translate-y-1 hover:shadow-lg
              ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Quiero sembrar con ustedes
              </>
            )}
          </button>
          {error && (
            <p className="mt-5 text-sm font-medium text-red-600 flex items-center justify-center gap-2 bg-red-50 p-3 rounded-lg border border-red-200 animate-fade-in">
              <AlertCircle className="w-5 h-5" /> {error}
            </p>
          )}
        </div>
      </form>
    </section>
  );
};

export default RestaurantRegistrationForm;