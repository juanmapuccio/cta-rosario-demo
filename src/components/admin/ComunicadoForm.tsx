"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createComunicado, updateComunicado } from "@/app/admin/comunicados/actions"
import { Save, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

type ComunicadoData = {
  id?: string
  texto: string
  activo: boolean
}

export function ComunicadoForm({ initialData }: { initialData?: ComunicadoData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const isEditing = !!initialData?.id

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    
    // Explicitly handle checkboxes
    if (!formData.has("activo")) formData.set("activo", "false")

    try {
      let result
      if (isEditing) {
        result = await updateComunicado(initialData.id!, formData)
      } else {
        result = await createComunicado(formData)
      }

      if (result.success) {
        toast.success(isEditing ? "Comunicado actualizado" : "Comunicado publicado")
        router.push("/admin/comunicados")
        router.refresh()
      } else {
        toast.error(result.error || "Ocurrió un error inesperado")
      }
    } catch {
      toast.error("Error de conexión al servidor.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/comunicados" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Alerta" : "Nuevo Comunicado"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificando una alerta existente." : "Crear una nueva alerta visual breve para los afiliados."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
        
        <div className="space-y-4">
          <div>
            <label htmlFor="texto" className="block text-sm font-bold text-slate-700 mb-1">Texto del Comunicado</label>
            <textarea 
              id="texto" 
              name="texto" 
              rows={3}
              required
              defaultValue={initialData?.texto}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all resize-none"
              placeholder="Ej: ATENCIÓN: Asamblea Extraordinaria suspendida por alerta meteorológica."
            ></textarea>
            <p className="text-xs text-slate-500 mt-1">Este texto se verá resaltado en la web, procurá que sea breve.</p>
          </div>

          <div className="pt-2">
            <label className="flex items-center cursor-pointer group">
              <input 
                type="checkbox" 
                name="activo" 
                value="true"
                defaultChecked={initialData ? initialData.activo : true}
                className="w-5 h-5 rounded border-slate-300 text-cta-rojo focus:ring-cta-rojo transition-colors"
              />
              <span className="ml-2 text-sm font-bold text-slate-700 group-hover:text-slate-900">
                Mantener Activo (Visible)
              </span>
            </label>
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
              <><Save className="w-5 h-5 mr-2" /> {isEditing ? "Actualizar Alerta" : "Publicar Alerta"}</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
