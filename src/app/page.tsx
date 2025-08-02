<<<<<<< HEAD
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Search, MapPin, Calendar, TrendingUp, TrendingDown, Minus, Activity, Eye } from 'lucide-react';
import RestauranteInteresadoForm from './components/RestaurantesComponente';
import { Leaf } from 'lucide-react'; 
import  StorySection from './components/StorySection'
import DonationModal from './components/DonationModal'
import AportarSemilla from './components/AportarSemillaComponente'
const categories = ['Todos', 'Frutas', 'Verduras_Hortalizas', 'Tubérculos', 'Condimentos', 'Hierbas', 'Legumbres'];

const getProductEmoji = (tipo: string) => {
  const emojiMap: Record<string, string> = {
    'Frutas': '🍎',
    'Verduras_Hortalizas': '🥬',
    'Tubérculos': '🥔',
    'Condimentos': '🧅',
    'Hierbas': '🌿',
    'Legumbres': '🫘',
  };
  return emojiMap[tipo] || '🌱';
};

const myCrops = [
  { code: 'P001', name: 'Cilantro', startDate: '04/06/2025', status: 'Cosecha' },
  { code: 'P002', name: 'Cebollín', startDate: '01/06/2025', status: 'Crecimiento' },
  { code: 'P003', name: 'Arveja', startDate: '09/06/2025', status: 'Siembra' },
  { code: 'P004', name: 'Cebolla puerro', startDate: '15/06/2025', status: 'Planificación' },
];

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [products, setProducts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [viewMode, setViewMode] = useState<'compact' | 'detailed'>('compact');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    fetch('https://encosecha-backend-1-0.onrender.com/productos-precios')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Error al obtener productos:', err));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Abre el modal automáticamente después de 1 segundo (ajusta el tiempo si es necesario)
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 1000); // Retraso de 1 segundo

    // Limpia el temporizador si el componente se desmonta
    return () => clearTimeout(timer);
  }, []); // El array vacío asegura que este efecto se ejecute solo una vez al montar


  const filteredProducts = products.filter(product => {
    const matchesSearch = product.producto.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.tipo_producto === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDateTime = (date: Date): string => {
    return date.toLocaleString('es-CO', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  
  const getTrendIcon = (variation: number) => {
    if (variation > 0) return <TrendingUp className="w-3 h-3" />;
    if (variation < 0) return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  const getTrendColor = (variation: number) => {
    if (variation > 0) return 'text-green-600';
    if (variation < 0) return 'text-red-500';
    return 'text-gray-500';
  };

  
  const getVariacionPromedio = (product: any) => {
    if (!product.promedio || !product.promedio_ayer) return 0;
    return ((product.promedio - product.promedio_ayer) / product.promedio_ayer) * 100;
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header profesional mejorado */}
      <header className="bg-white shadow-lg border-b-2 border-green-500">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">E</span>
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                  EnCosecha
                </h1>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <span className="text-sm bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full font-medium shadow-md">
                  MERCADO EN VIVO
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center bg-gray-50 px-3 py-2 rounded-lg">
                <MapPin className="w-4 h-4 mr-2 text-green-600" />
                <span className="font-medium">La Mayorista - Medellín</span>
              </div>
              <div className="flex items-center bg-gray-50 px-3 py-2 rounded-lg">
                <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                <span className="font-medium">{currentTime.toLocaleDateString('es-CO')}</span>
              </div>
              <div className="flex items-center bg-gray-50 px-3 py-2 rounded-lg font-mono">
                <Activity className="w-4 h-4 mr-2 text-orange-600" />
                <span className="font-medium">{formatDateTime(currentTime)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Buscador y filtros mejorados */}
        <section className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="flex flex-col lg:flex-row gap-4 items-center flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar productos en el mercado..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 font-medium"
                  />
                </div>
               
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setViewMode('compact')}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'compact'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>Vista Compacta</span>
                </button>
                <button
                  onClick={() => setViewMode('detailed')}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    viewMode === 'detailed'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Vista Detallada</span>
                </button>
              </div>
            </div>
          </div>
        </section>
 
        <section className="mb-8">
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
    
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-bold text-gray-800 flex items-center">
        <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mr-3">
          {/* Ícono 'Leaf' de Lucide, muy temático para cultivos */}
          <Leaf className="w-5 h-5" />
        </div>
        Mis Cultivos Activos
      </h2>
      <a href="#" className="text-sm font-medium text-green-600 hover:text-green-800 transition-colors">
        Ver todos
      </a>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {myCrops.map((crop) => (
        <div 
          key={crop.code} 
          className="group relative bg-gray-50 border border-gray-200 rounded-lg p-3 transition-all duration-300 hover:border-green-400 hover:shadow-md hover:-translate-y-1"
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-gray-900 truncate pr-2">{crop.name}</h3>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              crop.status === 'Cosecha' ? 'bg-green-100 text-green-800' :
              crop.status === 'Crecimiento' ? 'bg-blue-100 text-blue-800' :
              crop.status === 'Siembra' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-200 text-gray-800'
            }`}>
              {crop.status}
            </span>
          </div>
          
          <div className="text-xs text-gray-500 flex items-center space-x-4">
            <p className="flex items-center">
              {/* Ícono 'Calendar' de Lucide */}
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              {crop.startDate}
            </p>
            <p className="font-mono bg-gray-200/60 px-1.5 py-0.5 rounded-md">
              #{crop.code}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* Mercado en tiempo real mejorado */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full mr-3 flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              Precios de la central mayorista
            </h2>
            <div className="flex items-center bg-green-50 px-4 py-2 rounded-xl border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-3"></div>
              <span className="text-sm font-medium text-green-700">
                Actualizado: {formatDateTime(currentTime)}
              </span>
            </div>
          </div>

          {viewMode === 'compact' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredProducts.map((product, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50 border-2 hover:border-green-200 group">
                  <CardContent className="p-4">
                    <div className="text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="text-2xl">{getProductEmoji(product.tipo_producto)}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        {product.producto}
                      </h3>
                      <div className="text-xl font-bold text-green-700 mb-2">
                        {formatCurrency(product.promedio)}
                        <span className="text-xs text-gray-500 font-normal block mt-1">por kilogramo</span>
                      </div>
                      <div className={`flex items-center justify-center text-xs font-semibold mb-2 ${getTrendColor(getVariacionPromedio(product))}`}>
                        {getTrendIcon(getVariacionPromedio(product))}
                        <span className="ml-1">
                          {getVariacionPromedio(product) > 0 ? '+' : ''}{getVariacionPromedio(product).toFixed(1)}%
                        </span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2 text-xs text-gray-600">
                        <div className="mb-1">Rango: {formatCurrency(product.minimo_hoy)} - {formatCurrency(product.maximo_hoy)}</div>
                        <div className="text-green-600 font-medium">{product.volumen} disponible</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredProducts.map((product, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-white to-gray-50 border-2 hover:border-green-200 group">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <span className="text-3xl">{getProductEmoji(product.tipo_producto)}</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{product.producto}</h3>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                              {product.tipo_producto.replace('_', ' ').toUpperCase()}
                            </span>
                            <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium">
                              {product.volumen}
                            </span>
                            <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
                              {product.proveedores} proveedores
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
                        <div className="text-sm text-blue-600 font-semibold mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Precio Promedio Hoy
                        </div>
                        <div className="text-3xl font-bold text-blue-700 mb-2">
                          {formatCurrency(product.promedio)}
                        </div>
                        <div className={`text-sm flex items-center font-semibold ${getTrendColor(getVariacionPromedio(product))}`}>
                          {getTrendIcon(getVariacionPromedio(product))}
                          <span className="ml-1">
                            {getVariacionPromedio(product) > 0 ? '+' : ''}{getVariacionPromedio(product).toFixed(1)}% vs ayer
                          </span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200">
                        <div className="text-sm text-green-600 font-semibold mb-2">Precio Mínimo</div>
                        <div className="text-2xl font-bold text-green-700 mb-2">
                          {formatCurrency(product.minimo_hoy)}
                        </div>
                        <div className={`text-sm flex items-center font-semibold ${getTrendColor(product.variacion_precio_minimo)}`}>
                          {getTrendIcon(product.variacion_precio_minimo)}
                          <span className="ml-1">
                            {product.variacion_precio_minimo > 0 ? '+' : ''}{product.variacion_precio_minimo}%
                          </span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border border-orange-200">
                        <div className="text-sm text-orange-600 font-semibold mb-2">Precio Máximo</div>
                        <div className="text-2xl font-bold text-orange-700 mb-2">
                          {formatCurrency(product.maximo_hoy)}
                        </div>
                        <div className={`text-sm flex items-center font-semibold ${getTrendColor(product.variacion_precio_maximo)}`}>
                          {getTrendIcon(product.variacion_precio_maximo)}
                          <span className="ml-1">
                            {product.variacion_precio_maximo > 0 ? '+' : ''}{product.variacion_precio_maximo}%
                          </span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200">
                        <div className="text-sm text-gray-600 font-semibold mb-2">Ayer (Promedio)</div>
                        <div className="text-2xl font-bold text-gray-700 mb-2">
                          {formatCurrency(product.promedio_ayer)}
                        </div>
                        <div className="text-sm text-gray-500">
                          Rango: {formatCurrency(product.minimo_ayer)} - {formatCurrency(product.maximo_ayer)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Fuente: {product.fuente}
                      </span>
                      <span className="flex items-center font-mono">
                        <Activity className="w-4 h-4 mr-1" />
                        Actualizado: {formatDateTime(product.fecha_extraccion)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

  

          < StorySection/>
   
        {/* CTA Section mejorado */}
        <RestauranteInteresadoForm/>

      </main>
      <DonationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
=======
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
>>>>>>> 1080989 (Initial commit from Create Next App)
