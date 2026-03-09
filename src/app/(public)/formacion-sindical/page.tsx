import Image from "next/image"

export const metadata = {
  title: "Formación Sindical | CTA Rosario",
  description: "Espacio de formación, capacitación y debate para las y los trabajadores de la CTA Autónoma Regional Rosario.",
}

export default function FormacionSindicalPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="relative border-b-8 border-cta-rojo py-32 mb-16 overflow-hidden">
         <Image 
            src="/images/IMG_0681.jpg" 
            alt="Fondo Formación Sindical" 
            fill 
            className="object-cover object-[center_35%] z-0"
            priority
         />
         <div className="absolute inset-0 z-0 bg-linear-to-r from-slate-900/95 via-slate-900/75 to-slate-900/95"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center drop-shadow-lg">
               Formación Sindical
               <span className="w-20 h-2 bg-cta-rojo mt-8"></span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-medium drop-shadow-md leading-relaxed">
               Herramientas de debate, capacitación y reflexión para el fortalecimiento de nuestra organización y de la clase trabajadora.
            </p>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
          
          <div className="mb-10 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
             <Image 
                src="/images/IMG_8338.jpg" 
                alt="Formación Sindical y Capacitación" 
                width={1200} 
                height={600} 
                className="w-full h-auto object-cover m-0 aspect-video"
             />
          </div>

          <h2 className="text-3xl font-black text-slate-800 font-serif mb-6">El saber como herramienta de liberación</h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            La <strong>Formación Sindical</strong> es un pilar fundamental en la CTA Autónoma. Entendemos que el conocimiento de nuestros derechos, de nuestra historia y de las herramientas organizativas es esencial para dar las batallas del presente y pensar los horizontes futuros.
          </p>

          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Apostamos a una pedagogía emancipadora, donde el saber se construye colectivamente desde las experiencias, los saberes populares y el análisis crítico de la realidad sociolaboral que enfrentamos.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Ejes de Formación Prioritarios</h3>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-8">
            <li><strong>Historia del Movimiento Obrero:</strong> Para saber de dónde venimos y recuperar las memorias de lucha de nuestra clase.</li>
            <li><strong>Legislación Laboral y Derechos:</strong> Herramientas legales para la defensa cotidiana en los lugares de trabajo.</li>
            <li><strong>Economía Política:</strong> Análisis de la coyuntura, distribución de la riqueza y el impacto del modelo económico en los salarios.</li>
            <li><strong>Géneros, Diversidades y Sindicalismo:</strong> Perspectiva transfeminista para construir sindicatos más igualitarios y libres de violencias.</li>
            <li><strong>Salud Laboral y Condiciones de Trabajo:</strong> Prevención, mapeo de riesgos y defensa del cuerpo como territorio fundamental.</li>
          </ul>

          <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 mt-12 mb-6">
             <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="sm:w-1/3 w-full shrink-0">
                   <Image 
                      src="/images/protocolo-contra-violencia.jpg" 
                      alt="Protocolos y Formación" 
                      width={400} 
                      height={400} 
                      className="rounded-lg shadow-sm m-0 object-cover w-full h-full aspect-square"
                   />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-800 mb-3 ml-0 mt-0">Materiales y Cursos</h3>
                   <p className="text-slate-700 mb-0">
                     A través de nuestra secretaría de formación impulsamos talleres itinerantes, seminarios y producción de cuadernillos para todas las organizaciones de base y afiliados/as directos/as de la Central en toda la Regional Rosario.
                   </p>
                </div>
             </div>
          </div>

        </article>
      </div>
    </div>
  )
}
