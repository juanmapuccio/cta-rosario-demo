"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createUsuario, updateUsuario } from "@/app/admin/usuarios/actions"
import { Save, ArrowLeft, Loader2, ShieldAlert } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

type UserData = {
  id?: string
  name: string | null
  email: string | null
  role: string
}

export function UsuarioForm({ initialData }: { initialData?: UserData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const isEditing = !!initialData?.id

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    
    // Si estamos editando y no se puso password, borramos el campo para no actualizarlo
    if (isEditing && !formData.get("password")?.toString().trim()) {
      formData.delete("password")
    }

    try {
      let result: { success: boolean; error?: string } | undefined
      if (isEditing) {
        result = await updateUsuario(initialData.id!, formData)
      } else {
        result = await createUsuario(formData)
      }

      if (result?.success) {
        toast.success(isEditing ? "Usuario actualizado correctamente" : "Usuario creado correctamente")
        router.push("/admin/usuarios")
        router.refresh() // important to re-fetch active list
      } else {
        toast.error(result?.error || "Ocurrió un error inesperado")
      }
    } catch {
      toast.error("Error de conexión al servidor.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-4">
        <Link href="/admin/usuarios" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Usuario" : "Nuevo Usuario"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificar credenciales o permisos." : "Crear una nueva cuenta para acceder al panel."}
          </p>
        </div>
      </div>

      <div className="mb-8 flex items-start gap-3 bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="text-sm">
          <strong>Importante sobre los Roles:</strong>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li><strong>ADMIN:</strong> Control total. Puede crear/borrar otros usuarios.</li>
            <li><strong>EDITOR:</strong> Puede crear y editar contenido (Noticias, Agenda, etc) pero no tiene acceso a esta sección de Usuarios.</li>
          </ul>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
        
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1">Nombre Completo</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required
              defaultValue={initialData?.name || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: Juan Pérez"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-1">Correo Electrónico (Login)</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required
              defaultValue={initialData?.email || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: juan@sindicato.org"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-bold text-slate-700 mb-1">Rol en el Sistema</label>
            <select 
              id="role" 
              name="role" 
              required
              defaultValue={initialData?.role || "EDITOR"}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all bg-white font-medium"
            >
              <option value="EDITOR" className="font-medium">EDITOR - Editor de contenido</option>
              <option value="ADMIN" className="font-bold text-red-700">ADMIN - Acceso Total (Superusuario)</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-6">
            <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-1">
              Contraseña {isEditing && <span className="text-slate-400 font-medium">(Solo si desea cambiarla)</span>}
            </label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required={!isEditing}
              minLength={6}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder={isEditing ? "Dejar en blanco para mantener la actual" : "Mínimo 6 caracteres"}
              autoComplete="new-password"
            />
          </div>
        </div>

        <div className="flex justify-end pt-6 border-t border-slate-100">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-cta-rojo hover:bg-cta-rojo-hover disabled:bg-slate-400 text-white px-8 py-3 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Guardando...</>
            ) : (
              <><Save className="w-5 h-5 mr-2" /> {isEditing ? "Actualizar Cuenta" : "Crear Usuario"}</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
