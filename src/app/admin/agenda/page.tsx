import { getEventos } from "./actions"
import Link from "next/link"
import { Edit, Plus, Calendar } from "lucide-react"
import { DeleteEventoButton } from "@/components/admin/DeleteEventoButton"

export default async function AdminAgendaPage() {
  const eventos = await getEventos()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Agenda de Actividades</h1>
          <p className="text-slate-500 mt-1">Gestión de marchas, asambleas y reuniones.</p>
        </div>
        <Link 
          href="/admin/agenda/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Evento
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {eventos.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg">No hay eventos programados.</p>
            <Link href="/admin/agenda/crear" className="text-cta-rojo hover:underline font-medium mt-2 inline-block">
              Crear el primer evento
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 font-bold text-slate-700">Título</th>
                  <th className="p-4 font-bold text-slate-700">Fecha</th>
                  <th className="p-4 font-bold text-slate-700">Lugar</th>
                  <th className="p-4 font-bold text-slate-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map((evento) => (
                  <tr key={evento.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{evento.titulo}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-slate-700">
                        {new Date(evento.fecha).toLocaleDateString('es-AR')}
                      </div>
                      <div className="text-xs text-slate-500">{evento.hora}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-600 max-w-xs truncate">{evento.lugar}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/agenda/${evento.id}`}
                          className="p-2 text-slate-400 hover:text-cta-rojo hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteEventoButton id={evento.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
