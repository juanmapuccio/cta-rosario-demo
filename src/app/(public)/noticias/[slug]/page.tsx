import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Share2, Twitter, Facebook } from "lucide-react"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const noticia = await prisma.noticia.findUnique({ where: { slug } })

  if (!noticia) return { title: "Noticia no encontrada | CTA Rosario" }

  return {
    title: `${noticia.titulo} | CTA Rosario`,
    description: noticia.extracto,
  }
}

export const revalidate = 3600

export default async function NoticiaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const noticia = await prisma.noticia.findUnique({
    where: { slug },
  })

  if (!noticia || !noticia.publicada) {
    notFound()
  }

  return (
    <article className="min-h-screen bg-slate-50 pb-20">
      {/* Article Header & Image */}
      <header className="bg-slate-900 pt-32 pb-16 relative overflow-hidden border-b-8 border-cta-rojo">
        {noticia.imagen && (
           <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
              <Image 
                src={noticia.imagen} 
                alt={noticia.titulo} 
                fill 
                sizes="100vw"
                className="object-cover"
                priority 
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 to-transparent" />
           </div>
        )}
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 w-full">
           <Link href="/" className="inline-flex items-center text-slate-300 hover:text-white transition-colors uppercase tracking-wider text-sm font-bold mb-8">
             <ArrowLeft className="w-4 h-4 mr-2" />
             Volver a Inicio
           </Link>

           <div className="flex items-center gap-3 mb-6">
              <span className="bg-cta-rojo tracking-widest text-white text-xs font-bold uppercase py-1 px-3 shadow-md">
                {noticia.categoria}
              </span>
              <span className="text-slate-300 text-sm flex items-center gap-1.5 font-medium">
                <Calendar className="w-4 h-4" />
                {new Date(noticia.creadaEn).toLocaleDateString("es-AR", { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
           </div>

           <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-serif leading-tight">
             {noticia.titulo}
           </h1>
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
         <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8 md:p-12">
            
            {/* Extract (Lead) */}
            <p className="text-xl md:text-2xl text-slate-600 font-serif italic mb-10 pb-10 border-b border-slate-100 leading-relaxed">
               {noticia.extracto}
            </p>

            {/* Rich Text Body */}
            {/* Note: The content is mapped assuming valid HTML from the Admin CMS (TipTap) */}
            <div 
              className="max-w-none font-sans text-lg text-slate-700 leading-relaxed [&_p]:mb-6 [&_h2]:text-3xl [&_h2]:font-black [&_h2]:font-serif [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-2xl [&_h3]:font-black [&_h3]:font-serif [&_h3]:mt-8 [&_h3]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_a]:text-cta-rojo [&_a]:font-bold [&_a:hover]:text-cta-rojo-hover [&_img]:rounded-xl [&_img]:shadow-md [&_img]:mb-6 [&_blockquote]:italic [&_blockquote]:border-l-4 [&_blockquote]:border-cta-rojo [&_blockquote]:pl-4 [&_blockquote]:text-slate-500"
              dangerouslySetInnerHTML={{ __html: noticia.contenido }}
            />

            {/* Share Footer */}
            <footer className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-3 text-slate-500 font-bold uppercase tracking-wider text-sm">
                 <Share2 className="w-5 h-5 text-cta-rojo" />
                 Compartir Artículo
               </div>
               <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-slate-100 text-[#1DA1F2] flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-colors">
                     <Twitter className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-100 text-[#4267B2] flex items-center justify-center hover:bg-[#4267B2] hover:text-white transition-colors">
                     <Facebook className="w-5 h-5" />
                  </button>
               </div>
            </footer>

         </div>
      </main>
    </article>
  )
}
