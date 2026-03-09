import prisma from "@/lib/prisma"
import { FileText, Download, FolderOpen, Scale, BookOpen } from "lucide-react"

export const metadata = {
  title: "Documentos Institucionales | CTA Rosario",
  description: "Memorias, balances, actas paritarias y otros documentos de transparencia de la CTA Autónoma Regional Rosario.",
}

export const revalidate = 3600

export default async function InstitucionalPage() {
  const documentos = await prisma.documento.findMany({
    orderBy: { creadoEn: 'desc' },
    take: 50,
  })

  // Agrupar documentos por categoría para la UI
  const groupedDocs = documentos.reduce((acc, doc) => {
    if (!acc[doc.categoria]) {
      acc[doc.categoria] = []
    }
    acc[doc.categoria].push(doc)
    return acc
  }, {} as Record<string, typeof documentos>)

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Transparencia y Documentos
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
               Repositorio abierto para la clase trabajadora. Descargá las memorias, estatutos, actas paritarias y bibliografía gremial.
            </p>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
         {documentos.length === 0 ? (
           <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-cta-rojo">
             <FolderOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
             <h2 className="text-2xl font-bold text-slate-700">Repositorio Vacío</h2>
             <p className="text-slate-500 mt-2">Los materiales institucionales comenzarán a aparecer aquí cuando se carguen desde administración.</p>
           </div>
         ) : (
           <div className="space-y-12">
             {Object.entries(groupedDocs).map(([categoria, docs]) => (
               <section key={categoria} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                 
                 <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex items-center">
                    {categoria.toLowerCase().includes("paritaria") || categoria.toLowerCase().includes("estatuto") ? (
                       <Scale className="w-6 h-6 text-cta-rojo mr-3" />
                    ) : categoria.toLowerCase().includes("memoria") || categoria.toLowerCase().includes("balance") ? (
                       <BookOpen className="w-6 h-6 text-cta-rojo mr-3" />
                    ) : (
                       <FolderOpen className="w-6 h-6 text-cta-rojo mr-3" />
                    )}
                    <h2 className="text-2xl font-black text-slate-800 font-serif uppercase tracking-wider">{categoria}</h2>
                    <span className="ml-4 bg-white text-slate-500 text-xs font-bold px-3 py-1 rounded-full border border-slate-200 shadow-xs">
                       {docs.length} Archivos
                    </span>
                 </div>

                 <div className="divide-y divide-slate-100">
                   {docs.map((doc) => (
                     <div key={doc.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                       <div className="flex items-start gap-4">
                         <div className="bg-red-50 p-3 rounded-lg text-cta-rojo group-hover:bg-cta-rojo group-hover:text-white transition-colors border border-red-100">
                           <FileText className="w-8 h-8" />
                         </div>
                         <div>
                           <h3 className="text-lg font-bold text-slate-900 group-hover:text-cta-rojo transition-colors leading-tight mb-1">
                             {doc.titulo}
                           </h3>
                           {doc.descripcion && (
                             <p className="text-slate-500 text-sm mb-2 max-w-2xl">
                               {doc.descripcion}
                             </p>
                           )}
                           <span className="text-xs font-bold font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
                             Subido el {new Date(doc.creadoEn).toLocaleDateString("es-AR")}
                           </span>
                         </div>
                       </div>
                       
                       <div className="md:ml-auto pl-16 md:pl-0">
                         <a 
                           href={`/uploads/docs/${doc.archivo}`} 
                           download
                           target="_blank"
                           rel="noopener noreferrer"
                           className="inline-flex items-center px-6 py-2.5 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-lg hover:border-cta-rojo hover:text-cta-rojo transition-colors shadow-xs group/btn"
                         >
                           <Download className="w-4 h-4 mr-2 group-hover/btn:-translate-y-1 transition-transform" />
                           Descargar PDF
                         </a>
                       </div>
                     </div>
                   ))}
                 </div>
               </section>
             ))}
           </div>
         )}
      </div>

    </div>
  )
}
