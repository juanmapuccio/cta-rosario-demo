"use client"

import { MapPin, Phone, Mail, Clock, Send, Twitter, Facebook, Instagram } from "lucide-react"
import dynamic from "next/dynamic"

// Cargar el mapa de manera diferida solo cuando el usuario haga scroll hacia él
const LazyMap = dynamic(() => Promise.resolve(() => (
  <iframe 
     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.6946022630574!2d-60.65415842366835!3d-32.93264627063467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b7ab47f3b89b4f%3A0xc6e4df95772fb2a6!2sSan%20Lorenzo%201879%2C%20S2000ARU%20Rosario%2C%20Santa%20Fe!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
     className="absolute inset-0 w-full h-full border-0" 
     allowFullScreen={false} 
     loading="lazy" 
     referrerPolicy="no-referrer-when-downgrade"
     title="Mapa de CTA Rosario"
  ></iframe>
)), { 
  ssr: false,
  loading: () => <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-200 text-slate-400 font-medium">Cargando mapa interactivo...</div>
})

// Removed metadata from client component

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 bg-slate-800 opacity-50" style={{ backgroundImage: "linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%, #334155), linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%, #334155)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Contacto
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
               Acercate a nuestra sede gremial o comunicate mediante nuestros canales oficiales.
            </p>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Info de Contacto (Left Column) */}
            <div className="lg:col-span-1 space-y-8">
               
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                  <h2 className="text-2xl font-black text-slate-900 font-serif mb-6 border-b border-slate-100 pb-4">Nuestra Sede</h2>
                  
                  <ul className="space-y-6">
                     <li className="flex items-start">
                        <MapPin className="w-6 h-6 text-cta-rojo mr-4 shrink-0" />
                        <div>
                           <p className="font-bold text-slate-800">Dirección</p>
                           <p className="text-slate-600 mt-1">San Lorenzo 1879<br/>S2000 Rosario, Santa Fe</p>
                        </div>
                     </li>
                     <li className="flex items-start">
                        <Phone className="w-6 h-6 text-cta-rojo mr-4 shrink-0" />
                        <div>
                           <p className="font-bold text-slate-800">Teléfono</p>
                           <p className="text-slate-600 mt-1">+5493415023903</p>
                        </div>
                     </li>
                     <li className="flex items-start">
                        <Mail className="w-6 h-6 text-cta-rojo mr-4 shrink-0" />
                        <div>
                           <p className="font-bold text-slate-800">Correo Electrónico</p>
                           <p className="text-slate-600 mt-1 break-all">CTAROSARIO@GMAIL.COM</p>
                        </div>
                     </li>
                     <li className="flex items-start">
                        <Clock className="w-6 h-6 text-cta-rojo mr-4 shrink-0" />
                        <div>
                           <p className="font-bold text-slate-800">Horario de Atención</p>
                           <p className="text-slate-600 mt-1">Lunes a Viernes<br/>09:00 a 15:00 hs</p>
                        </div>
                     </li>
                  </ul>
               </div>

               <div className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-8 text-center text-white">
                  <h3 className="text-xl font-bold mb-6 font-serif tracking-wider">Redes Sociales</h3>
                  <div className="flex justify-center gap-4">
                     <a href="https://twitter.com/CTAROSARIO" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#1DA1F2] transition-colors">
                        <Twitter className="w-6 h-6" />
                     </a>
                     <a href="https://facebook.com/CTAROSARIO" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#4267B2] transition-colors">
                        <Facebook className="w-6 h-6" />
                     </a>
                     <a href="https://instagram.com/CTAAROSARIO" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#E1306C] transition-colors">
                        <Instagram className="w-6 h-6" />
                     </a>
                  </div>
               </div>

            </div>

            {/* Formulario y Mapa (Right Column) */}
            <div className="lg:col-span-2 space-y-8">
               
               {/* Formulario de Mensaje */}
               <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 md:p-10">
                  <h2 className="text-3xl font-black text-slate-900 font-serif mb-2">Envianos un mensaje</h2>
                  <p className="text-slate-500 mb-8 font-medium">Completá el formulario y te responderemos a la brevedad.</p>

                  <form className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                         <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Nombre Completo</label>
                         <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email</label>
                         <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                       </div>
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Asunto</label>
                       <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required>
                         <option value="">Seleccionar motivo...</option>
                         <option value="consulta">Consulta General</option>
                         <option value="gremial">Asesoramiento Gremial</option>
                         <option value="prensa">Prensa / Medios</option>
                         <option value="otros">Otros</option>
                       </select>
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Mensaje</label>
                       <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all resize-none" required></textarea>
                     </div>

                     <button 
                       type="submit" 
                       onClick={(e) => { e.preventDefault(); alert("Mensaje enviado (simulación).") }}
                       className="bg-cta-rojo text-white font-bold py-4 px-8 rounded-lg hover:bg-cta-rojo-hover transition-colors shadow-md flex items-center justify-center uppercase tracking-wider group float-right"
                     >
                       Enviar Consulta
                       <Send className="w-5 h-5 ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                     <div className="clear-both"></div>
                  </form>
               </div>

               {/* Mapa Embedido */}
               <div className="bg-slate-200 rounded-2xl overflow-hidden shadow-inner h-80 relative border border-slate-300">
                  <LazyMap />
               </div>

            </div>

        </div>
      </div>

    </div>
  )
}
