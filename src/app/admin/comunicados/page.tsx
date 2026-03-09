import { getComunicados } from "./actions"
import Link from "next/link"
import { Edit, Plus, AlertCircle } from "lucide-react"
import { DeleteComunicadoButton } from "@/components/admin/DeleteComunicadoButton"

export default async function AdminComunicadosPage() {
  const comunicados = await getComunicados()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Avisos y Comunicados</h1>
          <p className="text-slate-500 mt-1">Gestión de alertas urgentes o notas breves.</p>
        </div>
        <Link 
          href="/admin/comunicados/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Alerta
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {comunicados.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg">No hay comunicados activos ni en el historial.</p>
            <Link href="/admin/comunicados/crear" className="text-cta-rojo hover:underline font-medium mt-2 inline-block">
              Crear primer aviso
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 font-bold text-slate-700">Texto del Comunicado</th>
                  <th className="p-4 font-bold text-slate-700">Fecha</th>
                  <th className="p-4 font-bold text-slate-700 w-32">Estado</th>
                  <th className="p-4 font-bold text-slate-700 text-right w-24">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {comunicados.map((comunicado) => (
                  <tr key={comunicado.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="text-slate-900 font-medium wrap-break-word leading-relaxed">{comunicado.texto}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-700">
                        {new Date(comunicado.creadoEn).toLocaleDateString('es-AR')}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full whitespace-nowrap ${
                        comunicado.activo 
                          ? "bg-red-100 text-red-700 border border-red-200" 
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}>
                        {comunicado.activo ? "Visible" : "Archivado"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/comunicados/${comunicado.id}`}
                          className="p-2 text-slate-400 hover:text-cta-rojo hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteComunicadoButton id={comunicado.id} />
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
