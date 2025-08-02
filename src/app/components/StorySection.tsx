import Image from 'next/image';

const sections = [
  {
    id: 'carlos-ospina',
    title: 'Mi Nombre es Carlos Ospina: Agricultor y desarrollador de software',
    img: 'https://i.ibb.co/kgRDSgqn/Whats-App-Image-2025-07-08-at-4-12-46-PM-1.jpg',
    alt: 'Carlos Ospina, fundador de EnCosecha, en su finca',
    content: (
      <>
        Soy un **agricultor de corazón**, nacido y criado en estas montañas de Sonsón, Antioquia. Desde mis abuelos, aprendí el lenguaje de la tierra y vi la riqueza de nuestros suelos. Sin embargo, también noté cómo los intermediarios dificultaban que nuestros mejores productos llegaran a quienes más los valoran.
        <br /><br />
        Por eso, creé <strong className="text-emerald-700">EnCosecha.com</strong>: para construir un **puente directo desde nuestras fincas hasta las cocinas conscientes de Medellín**. Mi propósito es simple: que cada aguacate, cada fruto que llega a tus manos, te cuente su origen, su historia y su calidad.
      </>
    ),
  },
  {
    id: 'semillas-nativas',
    title: 'Rescatando Nuestras Raíces: Semillas Nativas',
    img: 'https://i.ibb.co/hzxCHSH/Whats-App-Image-2025-07-08-at-4-12-49-PM-1.jpg',
    alt: 'Variedades de aguacates criollos y semillas nativas de Colombia',
    content: (
      <>
        Antes del aguacate 'Hass', nuestra tierra nos ofrecía una explosión de **sabores, texturas y aromas únicos** en sus variedades criollas. Lamentablemente, muchas de estas joyas, perfectamente adaptadas a nuestro clima y suelo, se están perdiendo.
        <br /><br />
        En EnCosecha, tenemos una misión apasionada: <strong className="text-emerald-700">rescatar y proteger nuestras semillas nativas</strong>. Estamos recuperando variedades ancestrales, no solo para **preservar la biodiversidad**, sino para ofrecer a los chefs de Medellín un universo de sabores auténticos que contarán una historia única y memorable en cada plato.
      </>
    ),
  },
  {
    id: 'comercio-justo',
    title: 'Comercio Justo: Un Trato Donde Todos Ganan',
    img: 'https://i.ibb.co/Ng2DKfVv/Whats-App-Image-2025-02-12-at-8-29-01-PM-1.jpg',
    alt: 'Apretón de manos simbolizando un acuerdo justo entre agricultor y comprador',
    content: (
      <>
        El camino tradicional de la cosecha al plato a menudo está lleno de intermediarios, lo que **encarece el producto y reduce el ingreso** de quienes cultivan. Creemos firmemente en un modelo más equitativo.
        <br /><br />
        Al eliminar eslabones innecesarios en la cadena, <strong className="text-emerald-700">garantizamos un precio justo para el productor y un producto de calidad superior</strong> a un costo razonable para el restaurante. Es una relación **transparente y justa** donde el campo prospera, y la ciudad disfruta de lo mejor de nuestra cosecha.
      </>
    ),
  },
  {
    id: 'agricultura-sostenible',
    title: 'Cosechando un Futuro: Agricultura Limpia y Sostenible',
    img: 'https://i.ibb.co/Fk6mKz1P/Whats-App-Image-2025-07-08-at-4-12-48-PM-1.jpg',
    alt: 'Paisaje agrícola con prácticas sostenibles en Antioquia, Colombia',
    content: (
      <>
        Cuidar la tierra no es una opción, es nuestra **responsabilidad fundamental**. Estamos en una transición consciente hacia una <strong className="text-emerald-700">agricultura más limpia y sostenible</strong>. Esto implica mejorar la salud de nuestros suelos, optimizar el uso del agua y reducir al mínimo el uso de químicos.
        <br /><br />
        Queremos que cada aguacate de EnCosecha no solo sea delicioso, sino también el resultado de **prácticas que respetan y regeneran nuestro entorno**. Ofrecemos a Medellín un producto que es bueno para el cuerpo y para el alma de nuestro planeta.
      </>
    ),
  },
];

export default function StorySection() {
  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8"> {/* Removido el gradiente de fondo para ajustarnos a "sin color de fondo" */}
      {sections.map((section, index) => (
        <section
          key={section.id} // Usar el ID como key es más robusto
          className={`
            flex flex-col items-center max-w-7xl mx-auto my-24
            ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}
            ${index === 0 && 'md:items-start'} // Alineación diferente para la primera sección
            ${index === 1 && 'md:gap-x-20 lg:gap-x-32'} // Espaciado más amplio para la segunda
            ${index === 2 && 'md:gap-x-16 lg:gap-x-24'} // Espaciado intermedio para la tercera
            ${index === 3 && 'md:items-end'} // Alineación diferente para la última
          `}
        >
          {/* Contenedor de la Imagen */}
          <div className={`w-full ${index === 0 || index === 3 ? 'md:w-3/5' : 'md:w-1/2'} flex justify-center p-4 relative`}>
            <Image
              src={section.img}
              alt={section.alt}
              width={index === 0 || index === 3 ? 750 : 650} // Imágenes más grandes para secciones específicas
              height={index === 0 || index === 3 ? 500 : 450}
              className={`
                rounded-2xl shadow-xl object-cover transform transition-transform duration-500 ease-in-out hover:scale-[1.02]
                ${index === 0 ? 'md:rotate-1 md:-translate-x-4' : ''} /* Rotación para la primera */
                ${index === 1 ? 'md:shadow-2xl md:translate-y-2' : ''} /* Sombra y desplazamiento para la segunda */
                ${index === 2 ? 'md:-rotate-1 md:translate-x-4' : ''} /* Rotación inversa para la tercera */
                ${index === 3 ? 'md:grayscale hover:grayscale-0' : ''} /* Efecto de escala de grises para la última */
              `}
              priority={index === 0} // Carga prioritaria para la primera imagen
            />
             {/* Elemento decorativo flotante para la sección de Carlos */}
            {index === 0 && (
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:bottom-auto md:top-1/2 md:-left-8 md:-translate-y-1/2 bg-yellow-300 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold shadow-md rotate-3">
                ¡Desde Sonsón! 🚜
              </span>
            )}
             {/* Elemento decorativo flotante para la sección de Semillas */}
            {index === 1 && (
              <span className="absolute -top-4 right-1/4 md:-top-8 md:right-16 bg-lime-200 text-lime-800 px-4 py-2 rounded-full text-xs font-semibold shadow-md -rotate-3">
                Sabores olvidados ✨
              </span>
            )}
          </div>

          {/* Contenedor del Contenido de Texto */}
          <div className={`w-full ${index === 0 || index === 3 ? 'md:w-2/5' : 'md:w-1/2'} text-gray-800 text-center md:text-left p-4 space-y-5`}>
            <h2 className={`
              text-4xl sm:text-5xl font-extrabold mb-4 leading-tight
              ${index === 0 ? 'text-green-800' : ''}
              ${index === 1 ? 'text-orange-700' : ''}
              ${index === 2 ? 'text-blue-700' : ''}
              ${index === 3 ? 'text-purple-700' : ''}
              font-fredoka
            `}>
              {section.title}
            </h2>
            <p className="text-xl leading-relaxed text-gray-700 font-inter">
              {section.content}
            </p>
          </div>
        </section>
      ))}
    </main>
  );
}