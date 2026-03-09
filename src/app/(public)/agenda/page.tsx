import prisma from "@/lib/prisma"
import { Calendar as CalendarIcon, Clock, MapPin } from "lucide-react"

export const metadata = {
  title: "Agenda Gremial | CTA Rosario",
  description: "Calendario de actividades y asambleas de la CTA Rosario.",
}

export const revalidate = 3600

export default async function AgendaPage() {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  // Próximos eventos (fecha >= hoy)
  const futuros = await prisma.evento.findMany({
    where: { fecha: { gte: hoy } },
    orderBy: [{ fecha: 'asc' }, { hora: 'asc' }],
    take: 20,
  })

  // Eventos pasados recientes
  const pasados = await prisma.evento.findMany({
    where: { fecha: { lt: hoy } },
    orderBy: [{ fecha: 'desc' }, { hora: 'desc' }],
    take: 15,
  })

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-cta-rojo py-16 mb-12 relative overflow-hidden shadow-inner">
         <div className="absolute inset-0 z-0 bg-red-900 opacity-20" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest font-serif mb-6 inline-flex flex-col items-center">
               Agenda Gremial
               <span className="w-16 h-2 bg-white mt-6 opacity-80"></span>
            </h1>
            <p className="text-xl text-red-100 max-w-2xl mx-auto font-medium">
               Mantente informado sobre las próximas asambleas, marchas, plenarios y actividades de nuestra seccional.
            </p>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Próximos Eventos */}
        <section className="mb-16">
           <h2 className="text-3xl font-black text-slate-900 font-serif uppercase tracking-widest flex items-center mb-8 border-b-2 border-slate-200 pb-4">
              <CalendarIcon className="w-8 h-8 text-cta-rojo mr-3" />
              Próximos Eventos
           </h2>

           {futuros.length === 0 ? (
             <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-cta-rojo">
               <p className="text-xl text-slate-500 font-serif italic">No hay actividades programadas próximamente en la agenda.</p>
             </div>
           ) : (
             <div className="space-y-6">
                {futuros.map((ev) => {
                  const dateObj = new Date(ev.fecha)
                  const day = dateObj.getDate().toString().padStart(2, '0')
                  const month = dateObj.toLocaleDateString('es-AR', { month: 'long' })
                  const year = dateObj.getFullYear()
                  const isHoy = ev.fecha.getTime() === hoy.getTime()

                  return (
                    <article key={ev.id} className={`group bg-white rounded-2xl shadow-sm hover:shadow-xl border transition-all overflow-hidden flex flex-col md:flex-row ${isHoy ? 'border-cta-rojo shadow-red-500/10' : 'border-slate-100'}`}>
                       {/* Date Block */}
                       <div className={`md:w-48 shrink-0 flex flex-col items-center justify-center p-6 text-center border-b md:border-b-0 md:border-r ${isHoy ? 'bg-red-50 border-cta-rojo border-opacity-20 text-cta-rojo' : 'bg-slate-50 border-slate-100 text-slate-700'}`}>
                          <span className="text-sm font-bold uppercase tracking-widest mb-1">{month} {year}</span>
                          <span className="text-6xl font-black font-serif leading-none tracking-tighter">{day}</span>
                          {isHoy && <span className="mt-3 bg-cta-rojo text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full animate-pulse">¡HOY!</span>}
                       </div>

                       {/* Content Block */}
                       <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                          <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-cta-rojo transition-colors font-serif leading-tight">
                            {ev.titulo}
                          </h3>
                          
                          {ev.descripcion && (
                             <p className="text-slate-600 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100 text-sm">
                               {ev.descripcion}
                             </p>
                          )}

                          <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-slate-500 uppercase tracking-wide mt-auto">
                             <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-md">
                               <Clock className="w-4 h-4 mr-2 opacity-70" />
                               {ev.hora} hs
                             </div>
                             <div className="flex items-center px-3 py-1.5 rounded-md text-cta-rojo bg-red-50">
                               <MapPin className="w-4 h-4 mr-2" />
                               {ev.lugar}
                             </div>
                          </div>
                       </div>
                    </article>
                  )
                })}
             </div>
           )}
        </section>


        {/* Eventos Pasados (Recientes) */}
        {pasados.length > 0 && (
          <section>
             <h2 className="text-2xl font-black text-slate-400 font-serif uppercase tracking-widest flex items-center mb-8 border-t-2 border-slate-200 pt-16">
                Actividades Pasadas
             </h2>
             <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <ul className="divide-y divide-slate-100">
                   {pasados.map(ev => {
                      const dateObj = new Date(ev.fecha)
                      const formattedDate = dateObj.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
                      return (
                        <li key={ev.id} className="p-4 sm:px-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row items-center gap-4">
                           <span className="text-slate-400 font-mono text-sm whitespace-nowrap bg-slate-100 px-2 py-1 rounded">{formattedDate}</span>
                           <span className="font-bold text-slate-700 flex-1">{ev.titulo}</span>
                        </li>
                      )
                   })}
                </ul>
             </div>
          </section>
        )}

      </div>

    </div>
  )
}
