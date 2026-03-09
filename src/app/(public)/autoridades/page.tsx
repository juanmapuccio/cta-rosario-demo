import prisma from "@/lib/prisma"
import Image from "next/image"
import { Users, GraduationCap, Building2 } from "lucide-react"

export const metadata = {
  title: "Autoridades | CTA Rosario",
  description: "Directorio de autoridades de la Central de Trabajadores de la Argentina, seccional Rosario.",
}

export const revalidate = 3600

export default async function AutoridadesPage() {
  const autoridades = await prisma.autoridad.findMany({
    where: { activa: true },
    orderBy: { orden: 'asc' },
    take: 50,
  })

  // Optionally group them if "sector" dictates it, but a simple grid works too.
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 bg-slate-800 opacity-50" style={{ backgroundImage: "radial-gradient(#334155 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Estructura Gremial
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
               Conocé a las compañeras y compañeros que conforman el cuerpo de delegados y la comisión directiva de la seccional Rosario.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         {autoridades.length === 0 ? (
           <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 shadow-sm">
             <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
             <h2 className="text-2xl font-bold text-slate-700">Aún no hay autoridades cargadas</h2>
             <p className="text-slate-500 mt-2">Visite el panel de administración para empezar a agregar al directorio gremial.</p>
           </div>
         ) : (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
             {autoridades.map((autoridad) => (
               <div key={autoridad.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                  <div className="h-64 relative bg-slate-100 overflow-hidden">
                     {autoridad.foto ? (
                       <Image 
                         src={autoridad.foto} 
                         alt={autoridad.nombre}
                         fill
                         sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                         className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                       />
                     ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-200 text-slate-400 group-hover:text-cta-rojo transition-colors">
                          <Users className="w-20 h-20 opacity-50" />
                        </div>
                     )}
                     <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                     
                     {/* Floating Sector Badge */}
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-cta-rojo text-xs font-bold uppercase py-1.5 px-3 rounded-full shadow-sm flex items-center gap-1.5 border border-white/20">
                        {autoridad.sector.toLowerCase().includes("docente") || autoridad.sector.toLowerCase().includes("amsafe") ? (
                          <GraduationCap className="w-3.5 h-3.5" />
                        ) : (
                          <Building2 className="w-3.5 h-3.5" />
                        )}
                        {autoridad.sector}
                     </div>
                  </div>
                  
                  <div className="p-6 text-center transform group-hover:-translate-y-2 transition-transform duration-300 bg-white">
                     <h3 className="text-xl font-black text-slate-900 font-serif leading-tight mb-2 group-hover:text-cta-rojo transition-colors">
                        {autoridad.nombre}
                     </h3>
                     <p className="font-bold text-slate-500 text-sm uppercase tracking-wide">
                        {autoridad.cargo}
                     </p>
                  </div>
               </div>
             ))}
           </div>
         )}
      </div>

    </div>
  )
}
