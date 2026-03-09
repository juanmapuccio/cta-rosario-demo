import Link from "next/link"
import Image from "next/image"
import { HeroCarousel } from "@/components/features/HeroCarousel"
import { TwitterFeed } from "@/components/features/TwitterFeed"
import { ArrowRight, Calendar } from "lucide-react"
import prisma from "@/lib/prisma"

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
)

export const revalidate = 3600 // Re-generate page every hour

export default async function HomePage() {
  const recientes = await prisma.noticia.findMany({
    where: { publicada: true },
    orderBy: { creadaEn: "desc" },
    take: 4
  })

  // Simulated "En Tendencia" just takes the next 3 or a fallback
  const tendencia = await prisma.noticia.findMany({
    where: { publicada: true, destacada: true },
    orderBy: { creadaEn: "desc" },
    take: 3
  })

  // COMUNICADOS URGENTES
  const comunicados = await prisma.comunicado.findMany({
    where: { activo: true },
    orderBy: { creadoEn: "desc" }
  })

  // EVENTOS PRÓXIMOS
  const hoy = new Date()
  hoy.setHours(0,0,0,0) // from start of today

  const eventos = await prisma.evento.findMany({
    where: { fecha: { gte: hoy } },
    orderBy: [ { fecha: "asc" }, { hora: "asc" } ],
    take: 3
  })

  return (
    <>
      {/* Ticker de Comunicados Urgentes */}
      {comunicados.length > 0 && (
        <div className="bg-cta-rojo/90 border-b border-cta-rojo text-white py-2 overflow-hidden flex items-center relative z-20 group text-sm font-bold uppercase tracking-widest backdrop-blur-sm">
          <div className="bg-cta-rojo absolute left-0 top-0 bottom-0 z-10 px-6 py-2 hidden md:flex items-center justify-center border-r-16 border-r-transparent shadow-[20px_0_20px_-10px_rgba(0,0,0,0.5)]">
             <span className="flex items-center gap-2">⚠️ Comunicados Urgentes</span>
          </div>
          
          <div className="w-full overflow-hidden flex whitespace-nowrap">
             {/* Wrapper de animación. Duplicamos el contenido para el efecto cíclico infinito */}
            <div className="animate-marquee-infinite flex w-max hover:[animation-play-state:paused] transition-all">
              {[...comunicados, ...comunicados].map((com, idx) => (
                <span key={`${com.id}-${idx}`} className="inline-flex items-center mx-8">
                  {com.texto} <span className="mx-8 text-black/30">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hero Carousel Dinámico */}
      <HeroCarousel slides={
        // If we don't have exactly highlighted news, we use the combined top 4 recent ones to cycle
        tendencia.length >= 3 ? tendencia.map(n => ({
          id: n.id,
          titulo: n.titulo,
          extracto: n.extracto,
          imagen: n.imagen || "/images/IMG_0681.jpg", // Fallback
          slug: n.slug,
          categoria: n.categoria
        })) : recientes.map(n => ({
          id: n.id,
          titulo: n.titulo,
          extracto: n.extracto,
          imagen: n.imagen || "/images/IMG_0681.jpg",
          slug: n.slug,
          categoria: n.categoria
        })).slice(0, 4)
      } />

      {/* Main Content Area (Original Style Layout) */}
      <section className="py-16 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10 border-b-2 border-slate-100 pb-4">
             <h2 className="text-3xl font-black text-slate-900 font-serif uppercase tracking-widest flex items-center">
                <span className="w-3 h-8 bg-cta-rojo mr-3 block"></span> 
                Notas Recientes
              </h2>
             <Link href="/noticias" className="text-cta-rojo font-bold hover:text-cta-rojo-hover group flex items-center uppercase text-sm tracking-wider">
              Ver Archivo <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Notas Recientes (Main Grid) */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recientes.length === 0 ? (
                   <div className="col-span-2 p-8 text-center text-slate-500 bg-slate-50 border border-slate-200 rounded-xl">
                      Aún no hay noticias publicadas.
                   </div>
                ) : (
                  recientes.map((post, i) => (
                    <Link href={`/noticias/${post.slug}`} key={post.id} className="group cursor-pointer flex flex-col h-full bg-slate-50 border border-slate-100 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="h-48 bg-slate-200 relative overflow-hidden">
                         <Image 
                            src={post.imagen || (i % 2 === 0 ? "/images/b_1763985979.jpg" : "/images/WhatsApp-Image-2026-02-04-at-2.58.38-PM.jpeg")}
                            alt={post.titulo}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="group-hover:scale-105 transition-transform duration-500 object-cover"
                          />
                         <div className="absolute top-4 bg-cta-rojo text-white text-xs font-bold uppercase py-1 px-3 shadow-md">
                            {post.categoria}
                         </div>
                      </div>
                      <div className="p-6 flex flex-col grow">
                        <span className="text-sm font-semibold text-slate-500 mb-2">{new Date(post.creadaEn).toLocaleDateString("es-AR")}</span>
                        <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-cta-rojo transition-colors font-serif mb-3 line-clamp-3">
                          {post.titulo}
                        </h3>
                        <div className="mt-auto">
                          <span className="text-cta-rojo font-bold text-sm flex items-center uppercase tracking-wide">
                            Leer Nota <ArrowRight className="ml-1 w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Right Column: En tendencia & Redes */}
            <div className="lg:col-span-4 space-y-12">
              
              {/* En tendencia Widget */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-wider flex items-center border-b border-slate-200 pb-3">
                  <span className="w-2 h-6 bg-cta-rojo mr-2 block"></span> 
                  En Tendencia
                </h3>
                <ul className="space-y-6">
                  {tendencia.length === 0 ? (
                    <li className="text-slate-500 text-sm">No hay noticias destacadas.</li>
                  ) : (
                    tendencia.map((post, i) => (
                      <li key={post.id} className="group">
                        <Link href={`/noticias/${post.slug}`} className="flex gap-4 items-start">
                          <span className="text-3xl font-black text-slate-200 group-hover:text-cta-rojo transition-colors leading-none">0{i+1}</span>
                          <span className="text-sm font-bold text-slate-700 group-hover:text-cta-rojo transition-colors leading-tight line-clamp-2">{post.titulo}</span>
                        </Link>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              {/* Próximos Eventos Widget */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -z-10"></div>
                <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-wider flex items-center border-b border-slate-100 pb-3">
                  <Calendar className="w-6 h-6 text-cta-rojo mr-2" /> 
                  Agenda CTA
                </h3>
                <ul className="space-y-4">
                  {eventos.length === 0 ? (
                    <li className="text-slate-500 text-sm italic">No hay receso gremial o actividades programadas pronto.</li>
                  ) : (
                    eventos.map(ev => {
                      const dateObj = new Date(ev.fecha)
                      const day = dateObj.getDate().toString().padStart(2, '0')
                      const month = dateObj.toLocaleDateString('es-AR', { month: 'short' }).toUpperCase()
                      
                      return (
                        <li key={ev.id} className="flex gap-4 items-start group">
                          <div className="bg-slate-100 rounded-lg text-center min-w-14 overflow-hidden group-hover:bg-red-50 transition-colors border border-slate-200">
                             <div className="bg-slate-800 text-white text-[10px] uppercase font-bold py-1 tracking-widest group-hover:bg-cta-rojo transition-colors">{month}</div>
                             <div className="text-xl font-black text-slate-700 py-1">{day}</div>
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 group-hover:text-cta-rojo transition-colors leading-tight line-clamp-2 text-sm">{ev.titulo}</h4>
                            <div className="text-xs text-slate-500 mt-1 flex flex-col gap-0.5">
                              <span>⏰ {ev.hora}</span>
                              <span className="truncate max-w-[200px]" title={ev.lugar}>📍 {ev.lugar}</span>
                            </div>
                          </div>
                        </li>
                      )
                    })
                  )}
                </ul>
                <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                   <Link href="/agenda" className="text-sm font-bold text-cta-rojo hover:text-cta-rojo-hover uppercase tracking-wider group">
                      Ver Calendario Completo <ArrowRight className="inline w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                   </Link>
                </div>
              </div>

              {/* Social / Twitter Widget */}
              <div>
                <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-wider flex items-center border-b border-slate-200 pb-3">
                  <XIcon className="w-5 h-5 text-black mr-3" /> 
                  Seguinos
                </h3>
                <TwitterFeed />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Quick Access Tiles */}
      <section className="bg-slate-100 py-16 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
               {[
                 { title: "Nuestra Historia", icon: <ArrowRight />, href: "/historia" },
                 { title: "Autoridades", icon: <ArrowRight />, href: "/autoridades" },
                 { title: "Agenda", icon: <Calendar />, href: "/agenda" },
                 { title: "Comunicados", icon: <ArrowRight />, href: "/comunicados" },
               ].map((item, i) => (
                 <Link href={item.href} key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-200 hover:border-cta-rojo transition-all group flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-slate-100 group-hover:bg-red-50 text-slate-400 group-hover:text-cta-rojo rounded-full flex items-center justify-center mb-4 transition-colors">
                       {item.icon}
                    </div>
                    <span className="font-bold font-serif text-slate-700 group-hover:text-cta-rojo">{item.title}</span>
                 </Link>
               ))}
            </div>
         </div>
      </section>
    </>
  )
}
