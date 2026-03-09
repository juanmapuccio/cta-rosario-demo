import { getNoticias } from "./actions"
import Link from "next/link"
import { Edit, Plus } from "lucide-react"
import { DeleteNoticiaButton } from "@/components/admin/DeleteNoticiaButton"

export default async function AdminNoticiasPage() {
  const noticias = await getNoticias()

  // La función de eliminado se maneja directamente desde el botón cliente
  // deleteNoticia se importa y usa en DeleteNoticiaButton

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Noticias</h1>
          <p className="text-slate-500">Gestión de artículos del portal público.</p>
        </div>
        <Link 
          href="/admin/noticias/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-4 py-2 rounded-lg font-bold flex items-center transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Noticia
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-bold">Título</th>
                <th className="p-4 font-bold text-center">Categoría</th>
                <th className="p-4 font-bold text-center">Estado</th>
                <th className="p-4 font-bold text-center">Fecha</th>
                <th className="p-4 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {noticias.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No hay noticias cargadas. Crea tu primer artículo.
                  </td>
                </tr>
              ) : (
                noticias.map((nota) => (
                  <tr key={nota.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-900 line-clamp-1">{nota.titulo}</p>
                      <p className="text-xs text-slate-500">{nota.slug}</p>
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full font-semibold">
                        {nota.categoria}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col gap-1 items-center">
                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${nota.publicada ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {nota.publicada ? "Publicada" : "Borrador"}
                        </span>
                        {nota.destacada && (
                          <span className="text-[10px] uppercase font-bold text-cta-rojo bg-red-50 px-2 py-0.5 rounded-full">
                            Destacada
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center text-sm text-slate-600">
                      {new Date(nota.creadaEn).toLocaleDateString("es-AR")}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link 
                          href={`/admin/noticias/${nota.id}`}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteNoticiaButton id={nota.id} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
