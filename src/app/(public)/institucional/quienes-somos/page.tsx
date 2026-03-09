import Image from "next/image"

export const metadata = {
  title: "¿Quiénes Somos? | CTA Rosario",
  description: "Conocé qué es la CTA Autónoma Regional Rosario, nuestros valores y quiénes pueden afiliarse.",
}

export default function QuienesSomosPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               ¿Quiénes Somos?
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
          
          <div className="mb-10 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
             <Image 
                src="/images/news_assembly_2.png" 
                alt="Asamblea CTA" 
                width={1200} 
                height={600} 
                className="w-full h-auto object-cover m-0"
             />
          </div>

          <h2 className="text-3xl font-black text-slate-800 font-serif mb-6">¿Qué es la CTA?</h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            La <strong>Central de Trabajadorxs de la Argentina</strong> nació en 1992 para luchar por una sociedad sin excluidos. Es la expresión de quienes construimos diariamente un nuevo modelo sindical en Argentina.
          </p>
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Nacimos para construir un sindicalismo que realmente represente y defienda los derechos de todxs lxs trabajadorxs. Nacimos para aportar a la construcción de una Argentina con trabajo digno, salud, educación y justicia para todo el pueblo.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Somos una Central de Trabajadorxs que contiene:</h3>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-8">
            <li><strong>Sindicatos</strong></li>
            <li><strong>Organizaciones Sociales</strong></li>
            <li><strong>Organizaciones de Jubilados</strong></li>
            <li><strong>Afiliados Directos</strong> (cualquier persona mayor de 14 años que vive, vivió o quiere vivir de su trabajo)</li>
          </ul>

          <div className="bg-blue-50 border-l-4 border-cta-rojo p-6 rounded-r-lg my-8">
            <h3 className="text-xl font-bold text-cta-rojo mb-2">Autonomía y Voto Directo</h3>
            <p className="text-slate-700 mb-4">
              La Central es autónoma políticamente ante los gobiernos, los patrones y los partidos políticos. Ser autónomos significa que solo lxs afiliadxs de la CTA somos quienes discutimos y tomamos decisiones para defender nuestros derechos.
            </p>
            <p className="text-slate-700">
              Cada afiliadx elige en forma directa a su conducción en los diferentes niveles (local, provincial y nacional). Se legitima la representatividad y se fortalece la democracia. Propiciamos la afiliación directa de cada trabajador a esta experiencia colectiva de nuevo tipo. Ello implica que no es necesario que el trabajador esté afiliado a un gremio para ser CTA.
            </p>
          </div>

          <h2 className="text-2xl font-black text-slate-800 font-serif mt-10 mb-6">¿Quienes se pueden afiliar?</h2>
          <p className="text-slate-700 mb-4">
            Trabajadorxs entendiendo por tales a todas las personas que viven del trabajo propio y no el ajeno. En principio podrán afilarse lxs trabajadorxs:
          </p>
          <ul className="list-decimal pl-6 space-y-2 text-slate-700 mb-8">
            <li>Con empleo;</li>
            <li>Sin empleo;</li>
            <li>Beneficiarios de alguna de las prestaciones del régimen la seguridad social;</li>
            <li>Autónomos y cuentapropistas en tanto no tengan trabajadores bajo su dependencia;</li>
            <li>Asociados o autogestivos;</li>
            <li>De la actividad doméstica.</li>
          </ul>

          <blockquote className="border-l-4 border-slate-300 pl-6 my-10 italic text-xl text-slate-600 font-serif">
            <p className="mb-2">&laquo;Somos caminantes: Marchamos, peleamos, no transamos.</p>
            <p className="mb-2">Somos pechera, bombo, canto, bandera de unidad.</p>
            <p className="mb-2">Somos autónomos del Estado, los partidos políticos y los patrones.</p>
            <p className="mb-2">Somos pueblo, somos trabajadores, somos CTA.</p>
            <p>Eso somos, parte de la historia que construye el futuro&raquo;</p>
          </blockquote>

          <div className="bg-slate-100 p-6 rounded-xl text-center mt-12">
            <p className="text-lg font-bold text-slate-800 mb-2">¡Sumate!</p>
            <p className="text-slate-600">
              Cualquier consulta no dudes en comunicarte a <a href="mailto:ctarosario@gmail.com" className="text-cta-rojo hover:underline">ctarosario@gmail.com</a> o seguinos en nuestras redes.
            </p>
          </div>

        </article>
      </div>
    </div>
  )
}
