"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createEvento, updateEvento } from "@/app/admin/agenda/actions"
import { Save, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

type EventoData = {
  id?: string
  titulo: string
  descripcion?: string | null
  fecha: Date | string
  hora: string
  lugar: string
}

export function EventoForm({ initialData }: { initialData?: EventoData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const isEditing = !!initialData?.id
  
  // Format Date to YYYY-MM-DD for native date input
  let formattedDate = ""
  if (initialData?.fecha) {
    const d = new Date(initialData.fecha)
    const month = String(d.getUTCMonth() + 1).padStart(2, '0')
    const day = String(d.getUTCDate()).padStart(2, '0')
    formattedDate = `${d.getUTCFullYear()}-${month}-${day}`
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    
    // Convert YYYY-MM-DD back to ISO-8601 string so Zod coerce.date works properly
    const dateInput = formData.get("fecha") as string
    if (dateInput) {
      // Create a Date object at noon UTC to avoid timezone shift issues
      const isoDate = new Date(`${dateInput}T12:00:00Z`).toISOString()
      formData.set("fecha", isoDate)
    }

    try {
      let result
      if (isEditing) {
        result = await updateEvento(initialData.id!, formData)
      } else {
        result = await createEvento(formData)
      }

      if (result.success) {
        toast.success(isEditing ? "Evento actualizado con éxito" : "Evento programado correctamente")
        router.push("/admin/agenda")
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
        <Link href="/admin/agenda" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Evento" : "Nuevo Evento"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificando evento existente en agenda." : "Programa una nueva asamblea, marcha o reunión."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
        
        <div className="space-y-4">
          <div>
            <label htmlFor="titulo" className="block text-sm font-bold text-slate-700 mb-1">Título del Evento</label>
            <input 
              type="text" 
              id="titulo" 
              name="titulo" 
              required
              defaultValue={initialData?.titulo}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: Asamblea Extraordinaria"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fecha" className="block text-sm font-bold text-slate-700 mb-1">Fecha</label>
              <input 
                type="date" 
                id="fecha" 
                name="fecha" 
                required
                defaultValue={formattedDate}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all bg-white"
              />
            </div>
            <div>
              <label htmlFor="hora" className="block text-sm font-bold text-slate-700 mb-1">Hora</label>
              <input 
                type="text" 
                id="hora" 
                name="hora" 
                required
                defaultValue={initialData?.hora}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
                placeholder="Ej: 10:00 hs"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="lugar" className="block text-sm font-bold text-slate-700 mb-1">Lugar</label>
            <input 
              type="text" 
              id="lugar" 
              name="lugar" 
              required
              defaultValue={initialData?.lugar}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: Sede CTA Rosario (San Lorenzo 1879)"
            />
          </div>

          <div>
            <label htmlFor="descripcion" className="block text-sm font-bold text-slate-700 mb-1">Descripción (Opcional)</label>
            <textarea 
              id="descripcion" 
              name="descripcion" 
              rows={4}
              defaultValue={initialData?.descripcion || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all resize-none"
              placeholder="Detalles adicionales sobre el evento..."
            ></textarea>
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
              <><Save className="w-5 h-5 mr-2" /> {isEditing ? "Actualizar Evento" : "Guardar Evento"}</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
