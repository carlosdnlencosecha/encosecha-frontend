// components/AportarSemillaSection.jsx
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {  Wallet, DollarSign, CheckCircle, Lock } from 'lucide-react'; // Importar iconos necesarios

const AportarSemillaSection = () => {
  const [cantidad, setCantidad] = useState(1);
  const [total, setTotal] = useState(2400);
  const [referencia, setReferencia] = useState('');
  const [integrityHash, setIntegrityHash] = useState('');

  // Genera una referencia única para la transacción
  const generarReferencia = useCallback(() => {
    // Usamos el timestamp actual y un número aleatorio para mayor unicidad
    return 'SEMILLA-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }, []);

  // Calcula el total en COP basado en la cantidad de semillas
  const calcularTotal = useCallback(() => {
    const nuevoTotal = cantidad * 2400;
    setTotal(nuevoTotal);
  }, [cantidad]);

  // Renderiza el widget de Wompi y calcula el hash de integridad
  const renderWidget = useCallback(async () => {
    // Es ALTAMENTE RECOMENDABLE usar variables de entorno para estas claves
    // Ejemplo: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY
    const publicKey = "pub_prod_OyFh1RaBXHgorEkrsiZHqjKwG6Gfx0Le";
    const claveIntegrity = "prod_integrity_aYJftcjDlX18I8H1HIlmyJWcx4DxkoaE";

    const totalEnCentavos = total * 100;
    const nuevaReferencia = generarReferencia();
    setReferencia(nuevaReferencia);

    const cadena = `${nuevaReferencia}${totalEnCentavos}COP${claveIntegrity}`;

    try {
      const encodedText = new TextEncoder().encode(cadena);
      const hashBuffer = await crypto.subtle.digest("SHA-256", encodedText);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
      setIntegrityHash(hashHex);

      const container = document.getElementById("wompi-button");
      if (container) {
        container.innerHTML = ""; // Limpiar antes de añadir el nuevo script

        const script = document.createElement("script");
        script.src = "https://checkout.wompi.co/widget.js";
        script.setAttribute("data-render", "button");
        script.setAttribute("data-public-key", publicKey);
        script.setAttribute("data-currency", "COP");
        script.setAttribute("data-amount-in-cents", totalEnCentavos);
        script.setAttribute("data-reference", nuevaReferencia);
        script.setAttribute("data-signature:integrity", hashHex);
        script.async = true;

        container.appendChild(script);
      }
    } catch (error) {
      console.error("Error al generar hash de integridad o renderizar Wompi:", error);
      // Opcional: Mostrar un mensaje de error al usuario
    }
  }, [total, generarReferencia]); // Dependencias para useCallback

  // Efecto para calcular el total cuando `cantidad` cambia
  useEffect(() => {
    calcularTotal();
  }, [cantidad, calcularTotal]);

  // Efecto para renderizar el widget de Wompi cuando el total o la referencia cambian
  useEffect(() => {
    // Renderizar el widget solo cuando el componente está montado en el cliente y el total es válido
    // y para evitar un render inicial antes de que Wompi esté listo si no hay un script cargado globalmente
    if (typeof window !== 'undefined' && total > 0) {
      renderWidget();
    }
  }, [total, renderWidget]);

  const handleCantidadChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    setCantidad(value);
  };

  return (
    <section id="apoyar" className="
      flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto my-20 p-4 sm:p-8
      justify-center items-center
    ">
      

      {/* Contenedor del formulario de aporte */}
      <div className="
        w-full lg:w-1/3 bg-white p-8 rounded-3xl shadow-2xl space-y-6
        border border-emerald-100 transform transition-transform duration-500 ease-in-out hover:scale-[1.005]
        relative z-10
      ">
        <h3 className="text-3xl font-bold text-emerald-800 font-fredoka mb-4 text-center">
          🌿 Aporta una semilla
        </h3>
        <p className="text-lg text-gray-700 leading-relaxed text-center mb-6">
          Con cada semilla (<strong className="text-emerald-700">$2.400 COP</strong>), apoyas la siembra limpia, el desarrollo de esta plataforma, y la conexión directa entre el campo y tu cocina.
        </p>

        {/* Campo de cantidad */}
        <div>
          <label htmlFor="cantidad" className="block text-sm font-semibold text-gray-700 mb-2">
            ¿Cuántas semillas quieres aportar?
          </label>
          <div className="relative">

            <input
              type="number"
              id="cantidad"
              min="1"
              value={cantidad}
              onChange={handleCantidadChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
            />
          </div>
        </div>

        {/* Total a pagar */}
        <p className="text-xl font-bold flex items-center justify-center gap-2 mt-6">
          <DollarSign className="w-6 h-6 text-emerald-600" /> Total a pagar:
          <span className="text-emerald-700 font-extrabold ml-2">
            ${total.toLocaleString()} COP
          </span>
        </p>

        {/* Botón de pago Wompi */}
        <div id="wompi-button" className="text-center mt-8">
          {/* Aquí se cargará el botón de Wompi dinámicamente */}
        </div>
        <p className="text-sm text-gray-500 text-center flex items-center justify-center gap-1 mt-4">
          <Lock className="w-4 h-4 text-gray-400" />
          Pago seguro a través de Wompi
        </p>
      </div>
    </section>
  );
};

export default AportarSemillaSection;