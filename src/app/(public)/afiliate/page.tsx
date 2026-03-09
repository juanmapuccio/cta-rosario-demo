"use client"

import { CheckCircle2, FileText, Send } from "lucide-react"

// Removed metadata from client component

export default function AfiliatePage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-slate-900 border-b-8 border-cta-rojo py-16 mb-16 relative overflow-hidden">
         <div className="absolute inset-0 z-0 bg-slate-800 opacity-50" style={{ backgroundImage: "linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%, #334155), linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%, #334155)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Sumate a la CTA
               <span className="w-16 h-2 bg-cta-rojo mt-6"></span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
               Fortalecé la organización de la clase trabajadora. Afiliarte es tu derecho y nuestra fuerza.
            </p>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Información y Requisitos */}
            <div>
               <h2 className="text-3xl font-black text-slate-900 font-serif mb-6">¿Por qué afiliarse?</h2>
               <p className="text-lg text-slate-700 leading-relaxed mb-8">
                  La CTA Autónoma es una central sindical que defiende incondicionalmente los derechos de todos los trabajadores y trabajadoras, estén ocupados, desocupados, precarizados o jubilados. Manteniendo autonomía de los gobiernos y los patrones.
               </p>

               <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 mb-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center border-b border-slate-100 pb-3">
                    <FileText className="w-6 h-6 mr-2 text-cta-rojo" /> 
                    Requisitos
                  </h3>
                  <ul className="space-y-4">
                     {[
                       "Fotocopia de DNI (Frente y Dorso).",
                       "Fotocopia del último recibo de sueldo (si aplica).",
                       "Completar la ficha de afiliación impresa o digital.",
                       "Ser mayor de 16 años (o aval de responsable)."
                     ].map((req, i) => (
                       <li key={i} className="flex items-start">
                         <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                         <span className="text-slate-700 font-medium">{req}</span>
                       </li>
                     ))}
                  </ul>
               </div>

               <div className="bg-red-50 border border-red-100 rounded-xl p-6 text-cta-rojo">
                  <p className="font-bold flex items-center">
                     📍 Trámite Presencial
                  </p>
                  <p className="text-sm mt-2 opacity-90">
                     También podés acercarte a nuestra sede en San Lorenzo 1879, Rosario, de Lunes a Viernes de 9 a 15hs con la documentación requerida.
                  </p>
               </div>
            </div>

            {/* Formulario de Pre-Inscripción */}
            <div>
               <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
                  <h3 className="text-2xl font-black text-slate-900 font-serif mb-2">Formulario de Pre-Afiliación</h3>
                  <p className="text-slate-500 text-sm mb-8">Completá tus datos y un delegado se comunicará para finalizar el trámite.</p>

                  <form className="space-y-5">
                     <div className="grid grid-cols-2 gap-5">
                       <div>
                         <label className="block text-sm font-bold text-slate-700 mb-1">Nombre</label>
                         <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-slate-700 mb-1">Apellido</label>
                         <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                       </div>
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">DNI</label>
                       <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Correo Electrónico</label>
                       <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Teléfono / WhatsApp</label>
                       <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required />
                     </div>

                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-1">Sector / Gremio / Ocupación</label>
                       <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-cta-rojo focus:border-transparent transition-all" required>
                         <option value="">Seleccionar sector...</option>
                         <option value="estatal">Estatal (ATE, etc.)</option>
                         <option value="docente">Docente (AMSAFE, Coad, etc.)</option>
                         <option value="privado">Sector Privado</option>
                         <option value="desocupado">Desocupado / Informal</option>
                         <option value="jubilado">Jubilado / Pensionado</option>
                         <option value="otro">Otro</option>
                       </select>
                     </div>

                     <button 
                       type="submit" 
                       onClick={(e) => { e.preventDefault(); alert("Formulario demostrativo. En producción enviaría un email o guardaría en BD.") }}
                       className="w-full bg-cta-rojo text-white font-bold py-3.5 rounded-lg hover:bg-cta-rojo-hover transition-colors shadow-md flex items-center justify-center uppercase tracking-wider mt-4 group"
                     >
                       Enviar Solicitud
                       <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                  </form>
               </div>
            </div>

        </div>
      </div>

    </div>
  )
}
