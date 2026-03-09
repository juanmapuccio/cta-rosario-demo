"use client"

import { ExternalLink } from "lucide-react"

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
)

export function TwitterFeed() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl w-full h-[600px] flex flex-col items-center justify-center relative group">
       {/* Background styling for visual interest */}
       <div className="absolute inset-0 z-0 flex opacity-10 pointer-events-none">
          <div className="w-full h-full bg-linear-to-br from-slate-700 to-black"></div>
       </div>
       
       <div className="relative z-10 flex flex-col items-center text-center p-8">
           <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mb-8 text-white shadow-xl border-4 border-slate-800 group-hover:scale-110 transition-transform duration-500">
             <XIcon className="w-12 h-12" />
           </div>
           
           <h3 className="text-3xl font-black text-white font-serif mb-4">Sumate a nuestra comunidad</h3>
           <p className="font-bold text-cta-rojo tracking-widest uppercase mb-4">@CTAROSARIO</p>
           
           <p className="text-lg text-slate-400 mb-10 max-w-sm">
             Seguinos en X para recibir actualizaciones en tiempo real, comunicados oficiales y coberturas de la asamblea gremial.
           </p>
           
           <a 
              href="https://x.com/ctarosario" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-8 py-4 bg-white text-black hover:bg-slate-200 rounded-md font-bold transition-all shadow-lg text-lg uppercase tracking-wider"
           >
              Leer en X <ExternalLink className="ml-3 w-5 h-5" />
           </a>
       </div>
    </div>
  )
}
