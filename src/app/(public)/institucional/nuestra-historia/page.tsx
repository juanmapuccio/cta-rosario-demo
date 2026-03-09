import Image from "next/image"

export const metadata = {
  title: "Nuestra Historia | CTA Rosario",
  description: "Un recorrido por la historia de lucha y reivindicación de los derechos de los trabajadores en la región de Rosario.",
}

export default function NuestraHistoriaPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Nuestra Historia
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
          
          <div className="mb-10 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
             <Image 
                src="/images/toscoportada-14607.jpg" 
                alt="Agustín Tosco - Historia" 
                width={1200} 
                height={600} 
                className="w-full h-auto object-cover m-0"
             />
          </div>

          <h2 className="text-3xl font-black text-slate-800 font-serif mb-6">Septiembre de revueltas, pérdidas y ejemplos</h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            La historia nos juega una mala pasada cuando nos arrebata a los imprescindibles. A lo largo de los años, nuestra filial ha sido testigo y protagonista directo de procesos de transformación inmensos. Desde la resistencia en las calles hasta las conquistas salariales, la <strong>CTA Autónoma Regional Rosario</strong> se forjó al calor de la lucha popular.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Hitos Fundamentales de Nuestra Lucha Local</h3>
          
          <div className="space-y-8 mt-6">
            
            <div className="border-l-4 border-cta-rojo pl-6">
              <h4 className="text-lg font-bold text-slate-900">Segundo Rosariazo | El hecho maldito de la historia rosarina</h4>
              <Image src="/images/Rosario-6.jpeg" alt="Rosariazo" width={800} height={400} className="rounded-lg object-cover my-4 aspect-video" />
              <p className="text-slate-600 mt-2">
                El 16 y 17 de septiembre de 1969 tuvo lugar el Segundo Rosariazo en la ciudad de Rosario. Marcó definitivamente el inicio del protagonismo de la clase obrera local.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-6">
              <h4 className="text-lg font-bold text-slate-900">Tosco y la clase obrera como vertebradora social</h4>
              <p className="text-slate-600 mt-2">
                Una fecha obligada de conmemoración. El legado de Agustín Tosco vive en cada asamblea y en nuestra concepción de autonomía e independencia de clase.
              </p>
            </div>
            
            <div className="border-l-4 border-slate-300 pl-6">
              <h4 className="text-lg font-bold text-slate-900">Héctor Quagliaro: en su nombre, la fuerza de lo colectivo</h4>
              <p className="text-slate-600 mt-2">
                La memoria institucional recupera recurrentemente la mítica figura fundacional, impulsándonos a mantener vivos los valores de honestidad, participación y resistencia permanente.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-6">
              <h4 className="text-lg font-bold text-slate-900">Actividades de cara al 19 y 20 de diciembre</h4>
              <p className="text-slate-600 mt-2">
                La rebelión popular y feroz del año 2001 dejó cicatrices y aprendizajes profundos. Cada diciembre desde nuestra central recordamos aquellos días ratificando que &quot;La calle es para luchar&quot;.
              </p>
            </div>

          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-12 mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Los lápices siguen escribiendo, el Rosariazo sigue latiendo</h3>
            <p className="text-slate-700">
              Cada 16 de septiembre recordamos a los pibes y pibas de la Noche de los Lápices, al tiempo que abrazamos el espíritu indomable del Rosariazo. Reafirmamos nuestro compromiso histórico de estar en la calle, junto al pueblo trabajador, siempre que un derecho sea vulnerado.
            </p>
          </div>

        </article>
      </div>
    </div>
  )
}
