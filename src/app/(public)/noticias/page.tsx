import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import prisma from "@/lib/prisma"

export const revalidate = 3600

export default async function NoticiasArchivePage() {
  const noticias = await prisma.noticia.findMany({
    where: { publicada: true },
    orderBy: { creadaEn: "desc" }
  })

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="mb-12 border-b border-slate-200 pb-6">
          <h1 className="text-4xl font-black text-slate-900 font-serif tracking-tight mb-4">
            Archivo de <span className="text-cta-rojo">Noticias</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl">
            Toda la actualidad, comunicados y acciones de la CTA Autónoma Regional Rosario.
          </p>
        </header>

        {noticias.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-lg">No hay noticias publicadas en este momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {noticias.map((noticia) => (
              <Link 
                key={noticia.id} 
                href={`/noticias/${noticia.slug}`}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:-translate-y-1"
              >
                {/* Imagen */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                  {noticia.imagen ? (
                    <Image
                      src={noticia.imagen}
                      alt={noticia.titulo}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <span className="text-slate-400 font-medium">CTA Rosario</span>
                    </div>
                  )}
                  {noticia.categoria && (
                    <div className="absolute top-4 left-4 bg-cta-rojo text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm z-10 uppercase tracking-wider">
                      {noticia.categoria}
                    </div>
                  )}
                </div>

                {/* Contenido */}
                <div className="p-6 flex flex-col grow">
                  <div className="flex items-center text-xs font-semibold text-slate-400 mb-3 space-x-4">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1.5" />
                      {new Date(noticia.creadaEn).toLocaleDateString("es-AR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                      })}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-3 leading-tight group-hover:text-cta-rojo transition-colors">
                    {noticia.titulo}
                  </h3>
                  
                  {noticia.extracto && (
                    <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                      {noticia.extracto}
                    </p>
                  )}
                  
                  <div className="mt-auto flex items-center text-cta-rojo font-bold text-sm tracking-wide">
                    Leer Nota <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
