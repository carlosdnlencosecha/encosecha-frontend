// components/DonationModal.tsx
'use client';

import React, { useState, useEffect, useCallback, MouseEvent, ChangeEvent } from 'react';
import Image from 'next/image';
import { DollarSign, Lock, X } from 'lucide-react';

// Definir las props del componente DonationModal
interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [cantidad, setCantidad] = useState<number>(1);
  const [total, setTotal] = useState<number>(2400);
  const [referencia, setReferencia] = useState<string>('');
  const [integrityHash, setIntegrityHash] = useState<string>('');

  // Genera una referencia única para la transacción
  const generarReferencia = useCallback((): string => {
    return 'SEMILLA-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }, []);

  // Calcula el total en COP basado en la cantidad de semillas
  const calcularTotal = useCallback((): void => {
    const nuevoTotal: number = cantidad * 2400;
    setTotal(nuevoTotal);
  }, [cantidad]);

  // Renderiza el widget de Wompi y calcula el hash de integridad
  const renderWidget = useCallback(async (): Promise<void> => {
    const publicKey = "pub_prod_OyFh1RaBXHgorEkrsiZHqjKwG6Gfx0Le";
    const claveIntegrity = "prod_integrity_aYJftcjDlX18I8H1HIlmyJWcx4DxkoaE";
    if (!publicKey || !claveIntegrity) {
      console.error("Wompi API keys are not defined in environment variables. Please check your .env.local file.");
      return;
    }

    const totalEnCentavos: number = total * 100;
    const nuevaReferencia: string = generarReferencia();
    setReferencia(nuevaReferencia);

    const cadena: string = `${nuevaReferencia}${totalEnCentavos}COP${claveIntegrity}`;

    try {
      const encodedText: Uint8Array = new TextEncoder().encode(cadena);
      const hashBuffer: ArrayBuffer = await crypto.subtle.digest("SHA-256", encodedText);
      const hashArray: number[] = Array.from(new Uint8Array(hashBuffer));
      const hashHex: string = hashArray.map((b: number) => b.toString(16).padStart(2, "0")).join("");
      setIntegrityHash(hashHex);

      const container = document.getElementById("wompi-button-modal");
      console.log('Wompi container element:', container); // Log para depuración
      if (container) {
        container.innerHTML = ""; // Limpiar antes de añadir el nuevo script

        const script: HTMLScriptElement = document.createElement("script");
        script.src = "https://checkout.wompi.co/widget.js";
        script.setAttribute("data-render", "button");
        script.setAttribute("data-public-key", publicKey);
        script.setAttribute("data-currency", "COP");
        script.setAttribute("data-amount-in-cents", totalEnCentavos.toString());
        script.setAttribute("data-reference", nuevaReferencia);
        script.setAttribute("data-signature:integrity", hashHex);
        script.async = true;

        container.appendChild(script);
        console.log('Wompi script appended to container.'); // Log para depuración
      } else {
        console.warn('Wompi button container not found. Retrying...');
      }
    } catch (error) {
      console.error("Error al generar hash de integridad o renderizar Wompi:", error);
    }
  }, [total, generarReferencia]);

  useEffect(() => {
    calcularTotal();
  }, [cantidad, calcularTotal]);

  useEffect(() => {
    if (isOpen && typeof window !== 'undefined' && total > 0) {
      console.log('Modal is open and total is valid. Attempting to render Wompi widget...'); // Log para depuración
      // Pequeño retardo para asegurar que el DOM esté listo y evitar race conditions
      const timer = setTimeout(() => {
        renderWidget();
      }, 200); // Aumentado a 200ms de retardo
      return () => clearTimeout(timer);
    }
  }, [isOpen, total, renderWidget]);

  const handleCantidadChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value: number = parseInt(e.target.value) || 1;
    setCantidad(value);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[100] p-4 animate-fade-in"
      onClick={onClose} // Cierra el modal al hacer clic fuera del contenido
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full transform transition-all duration-300 scale-95 animate-scale-up border-4 border-emerald-300"
        onClick={(e: MouseEvent) => e.stopPropagation()} // Evita que el clic dentro del modal cierre el modal
      >
        {/* Botón de cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors duration-200"
          aria-label="Cerrar modal"
        >
          <X className="w-7 h-7" />
        </button>

        <h3 className="text-3xl font-bold text-emerald-800 font-fredoka mb-4 text-center border-b pb-4 border-emerald-100">
          🌿 Aporta una semilla
        </h3>
        <p className="text-lg text-gray-700 leading-relaxed text-center mb-6">
          Con cada semilla (<strong className="text-emerald-700">$2.400 COP</strong>), apoyas la siembra limpia, el desarrollo de esta plataforma, y la conexión directa entre el campo y tu cocina.
        </p>

        {/* Campo de cantidad */}
        <div className="mb-6">
          <label htmlFor="cantidad-modal" className="block text-sm font-semibold text-gray-700 mb-2">
            ¿Cuántas semillas quieres aportar?
          </label>
          <div className="relative">
            <input
              type="number"
              id="cantidad-modal" // ID único para el input del modal
              min="1"
              value={cantidad}
              onChange={handleCantidadChange}
              // Eliminado pl-10 ya que no hay icono
              className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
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
        <div id="wompi-button-modal" className="text-center mt-8">
          {/* Aquí se cargará el botón de Wompi dinámicamente */}
        </div>
        <p className="text-sm text-gray-500 text-center flex items-center justify-center gap-1 mt-4">
          <Lock className="w-4 h-4 text-gray-400" />
          Pago seguro a través de Wompi
        </p>
      </div>
    </div>
  );
};

export default DonationModal;