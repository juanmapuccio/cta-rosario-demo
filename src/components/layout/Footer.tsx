import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Mail, MapPin, Phone, ArrowRight } from "lucide-react"

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
)

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t-4 border-cta-rojo pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section */}
        <div className="bg-slate-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between mb-16 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 z-0 opacity-10 flex">
             <div className="w-1/2 h-full bg-cta-rojo transform -skew-x-12 -translate-x-20"></div>
          </div>
          <div className="relative z-10 md:w-1/2 mb-6 md:mb-0">
            <h3 className="text-2xl md:text-3xl font-black text-white font-serif mb-2">Suscribite a nuestro boletín</h3>
            <p className="text-slate-400">Recibí las últimas publicaciones y noticias gremiales sin spam.</p>
          </div>
          <div className="relative z-10 w-full md:w-5/12 flex">
            <input 
              type="email" 
              placeholder="Dirección de correo electrónico" 
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-l-lg text-white focus:outline-none focus:border-cta-rojo focus:ring-1 focus:ring-cta-rojo transition-colors"
            />
            <button className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 font-bold rounded-r-lg flex items-center transition-colors">
              Suscribir <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="h-12 w-auto flex items-center justify-center p-1 transition-transform group-hover:scale-105">
                 <Image src="/images/logo-cta-a-blanco-borde-01.png" alt="CTA Autónoma Regional Rosario Logo" width={120} height={48} className="object-contain h-full w-auto drop-shadow-md" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white tracking-widest font-serif leading-none">CTA Autónoma</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest leading-tight uppercase">Regional Rosario</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Central de Trabajadores y Trabajadoras de la Argentina Autónoma Regional Rosario. 
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com/CTAROSARIO" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:text-white transition-all transform hover:scale-110">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/CTAROSARIO" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-black hover:text-white transition-all transform hover:scale-110">
                <span className="sr-only">X (Twitter)</span>
                <XIcon className="h-4 w-4" />
              </a>
              <a href="https://instagram.com/CTAAROSARIO" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#E1306C] hover:text-white transition-all transform hover:scale-110">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-6 flex items-center"><span className="w-2 h-2 rounded-full bg-cta-rojo mr-2"></span> Institucional</h3>
            <ul className="space-y-3">
              <li><Link href="/nosotros" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Quiénes Somos</Link></li>
              <li><Link href="/autoridades" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Autoridades</Link></li>
              <li><Link href="/afiliate" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors font-medium">Afiliate</Link></li>
              <li><Link href="/historia" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Nuestra Historia</Link></li>
              <li><Link href="/documentos" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Legislación y Docs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-6 flex items-center"><span className="w-2 h-2 rounded-full bg-cta-rojo mr-2"></span> Áreas Gremiales</h3>
            <ul className="space-y-3">
              <li><Link href="/categoria/derechos-humanos" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Derechos Humanos</Link></li>
              <li><Link href="/categoria/salud" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Salud</Link></li>
              <li><Link href="/categoria/educacion" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Educación</Link></li>
              <li><Link href="/categoria/genero" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Género y Diversidad</Link></li>
              <li><Link href="/categoria/bienes-comunes" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Bienes Comunes</Link></li>
              <li><Link href="/categoria/jubilados" className="text-slate-400 hover:text-cta-rojo text-sm transition-colors">Jubilados/as</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-6 flex items-center"><span className="w-2 h-2 rounded-full bg-cta-rojo mr-2"></span> Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-slate-500 mr-3 shrink-0 mt-0.5 group-hover:text-cta-rojo transition-colors" />
                <span className="text-slate-400 text-sm">San Lorenzo 1879<br/>Rosario, Santa Fe</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-slate-500 mr-3 shrink-0 group-hover:text-cta-rojo transition-colors" />
                <span className="text-slate-400 text-sm">+5493415023903</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-slate-500 mr-3 shrink-0 group-hover:text-cta-rojo transition-colors" />
                <a href="mailto:CTAROSARIO@GMAIL.COM" className="text-slate-400 hover:text-white transition-colors text-sm">CTAROSARIO@GMAIL.COM</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} CTA Autónoma Regional Rosario.
          </p>
          <div className="flex gap-6">
            <Link href="/admin/login" className="text-slate-600 hover:text-white text-xs font-semibold transition-colors flex items-center opacity-50 hover:opacity-100">
              Acceso Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
