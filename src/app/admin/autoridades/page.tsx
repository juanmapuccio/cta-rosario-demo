import { getAutoridades } from "./actions"
import Link from "next/link"
import { Edit, Plus, UsersRound, MoveVertical } from "lucide-react"
import { DeleteAutoridadButton } from "@/components/admin/DeleteAutoridadButton"
import Image from "next/image"

export default async function AdminAutoridadesPage() {
  const autoridades = await getAutoridades()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Directorio de Autoridades</h1>
          <p className="text-slate-500 mt-1">Gestión de miembros de la comisión directiva y referentes.</p>
        </div>
        <Link 
          href="/admin/autoridades/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Autoridad
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {autoridades.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <UsersRound className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg">No hay autoridades registradas.</p>
            <Link href="/admin/autoridades/crear" className="text-cta-rojo hover:underline font-medium mt-2 inline-block">
              Agregar el primer miembro
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 w-16"></th>
                  <th className="p-4 font-bold text-slate-700">Miembro</th>
                  <th className="p-4 font-bold text-slate-700">Cargo</th>
                  <th className="p-4 font-bold text-slate-700">Secretaría/Sector</th>
                  <th className="p-4 font-bold text-slate-700">Orden</th>
                  <th className="p-4 font-bold text-slate-700">Estado</th>
                  <th className="p-4 font-bold text-slate-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {autoridades.map((autoridad) => (
                  <tr key={autoridad.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      {autoridad.foto ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 relative">
                          <Image src={autoridad.foto} alt={autoridad.nombre} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                          {autoridad.nombre.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{autoridad.nombre}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-700">{autoridad.cargo}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-slate-600 bg-slate-100 rounded-md px-2 py-1 inline-block">
                        {autoridad.sector}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-500 flex items-center gap-1">
                        <MoveVertical className="w-3 h-3" /> {autoridad.orden}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                        autoridad.activa 
                          ? "bg-green-100 text-green-700" 
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        {autoridad.activa ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/autoridades/${autoridad.id}`}
                          className="p-2 text-slate-400 hover:text-cta-rojo hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteAutoridadButton id={autoridad.id} />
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
