import { getUsuarios } from "./actions"
import Link from "next/link"
import { Edit, Plus, Users, ShieldAlert, ShieldCheck } from "lucide-react"
import { DeleteUsuarioButton } from "@/components/admin/DeleteUsuarioButton"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AdminUsuariosPage() {
  const session = await auth()
  
  // Double protection on the page level
  if (!session || session.user.role !== "ADMIN") {
    redirect("/admin/dashboard")
  }

  const usuarios = await getUsuarios()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Gestión de Accesos</h1>
          <p className="text-slate-500 mt-1">Administración de usuarios y permisos del portal.</p>
        </div>
        <Link 
          href="/admin/usuarios/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Usuario
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {usuarios.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Users className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg">No hay usuarios registrados.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 font-bold text-slate-700">Nombre</th>
                  <th className="p-4 font-bold text-slate-700">Email (Login)</th>
                  <th className="p-4 font-bold text-slate-700">Rol</th>
                  <th className="p-4 font-bold text-slate-700">Alta</th>
                  <th className="p-4 font-bold text-slate-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((user) => (
                  <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{user.name || "Sin nombre"}</div>
                      {session.user.id === user.id && (
                        <span className="text-xs bg-slate-200 px-2 py-0.5 rounded-full mt-1 inline-block font-medium">Tú</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded inline-block">
                        {user.email}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full flex items-center gap-1 w-max ${
                        user.role === "ADMIN" 
                          ? "bg-red-100 text-red-700 border border-red-200" 
                          : "bg-blue-100 text-blue-700 border border-blue-200"
                      }`}>
                        {user.role === "ADMIN" ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-500">
                        {new Date(user.createdAt).toLocaleDateString('es-AR')}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/usuarios/${user.id}`}
                          className="p-2 text-slate-400 hover:text-cta-rojo hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteUsuarioButton id={user.id} currentUserId={session.user.id} />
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
