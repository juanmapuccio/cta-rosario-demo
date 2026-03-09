"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { createNoticia, updateNoticia } from "@/app/admin/noticias/actions"
import { Save, ArrowLeft, Loader2, UploadCloud, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import imageCompression from "browser-image-compression"
import { toast } from "sonner"

type NoticiaData = {
  id?: string
  titulo: string
  extracto: string
  contenido: string
  categoria: string
  imagen?: string | null
  publicada: boolean
  destacada: boolean
}

export function NoticiaForm({ initialData }: { initialData?: NoticiaData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initialData?.imagen || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isEditing = !!initialData?.id

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setLoading(true)
      
      toast.promise(
        async () => {
          const options = {
            maxSizeMB: 3,
            maxWidthOrHeight: 1280,
            useWebWorker: true,
            fileType: "image/jpeg"
          }
          const compressedFile = await imageCompression(file, options)
          const finalFile = new File([compressedFile], `optimized-${Date.now()}.jpg`, { type: "image/jpeg" })
          
          setImageFile(finalFile)
          setPreview(URL.createObjectURL(finalFile))
          return finalFile
        },
        {
          loading: 'Optimizando imagen...',
          success: 'Imagen procesada y lista',
          error: 'Error al procesar la imagen',
          finally: () => setLoading(false)
        }
      )
    }
  }

  function handleRemoveImage() {
    setImageFile(null)
    setPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    
    // Explicitly handle checkboxes (FormData doesn't include unchecked boxes)
    if (!formData.has("publicada")) formData.set("publicada", "false")
    if (!formData.has("destacada")) formData.set("destacada", "false")
    if (imageFile) {
      formData.set("imagenFile", imageFile)
    }
    // Si borró la imagen anterior pero no subió una nueva
    if (!preview && isEditing) {
      formData.set("removeImagen", "true")
    }

    try {
      let result
      if (isEditing) {
        result = await updateNoticia(initialData.id!, formData)
      } else {
        result = await createNoticia(formData)
      }

      if (result.success) {
        toast.success(isEditing ? "Noticia actualizada con éxito" : "Noticia publicada correctamente")
        router.push("/admin/noticias")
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
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/noticias" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Noticia" : "Crear Noticia"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificando artículo existente." : "Redacta un nuevo artículo para el portal."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
        
        <div className="space-y-4">
          <div>
            <label htmlFor="titulo" className="block text-sm font-bold text-slate-700 mb-1">Título</label>
            <input 
              type="text" 
              id="titulo" 
              name="titulo" 
              required
              defaultValue={initialData?.titulo}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: Multitudinaria marcha en defensa de la salud pública"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="categoria" className="block text-sm font-bold text-slate-700 mb-1">Categoría</label>
              <select 
                id="categoria" 
                name="categoria" 
                required
                defaultValue={initialData?.categoria || "Gremiales"}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all bg-white"
              >
                <option value="Noticias">Noticias Generales</option>
                <option value="Gremiales">Gremiales</option>
                <option value="Derechos Humanos">Derechos Humanos</option>
                <option value="Salud">Salud</option>
                <option value="Educación">Educación</option>
                <option value="Género y Diversidad">Género y Diversidad</option>
                <option value="Bienes Comunes">Bienes Comunes</option>
                <option value="Jubilados/as">Jubilados/as</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Imagen de Portada</label>
              
              {preview ? (
                <div className="relative w-full h-48 bg-slate-100 rounded-lg overflow-hidden border border-slate-200 group">
                  <Image src={preview} alt="Vista previa" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      type="button" 
                      onClick={handleRemoveImage}
                      className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors shadow-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <label 
                  htmlFor="imagen_upload" 
                  className="w-full h-48 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-slate-500 hover:border-cta-rojo hover:text-cta-rojo hover:bg-red-50 transition-all cursor-pointer"
                >
                  <UploadCloud className="w-8 h-8 mb-2" />
                  <span className="font-medium">Subir y Optimizar Imagen</span>
                  <span className="text-xs text-slate-400 mt-1">Máximo 3MB. Se convertirá a JPG.</span>
                </label>
              )}
              <input 
                type="file" 
                id="imagen_upload"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          </div>

          <div>
            <label htmlFor="extracto" className="block text-sm font-bold text-slate-700 mb-1">Extracto (Bajada)</label>
            <textarea 
              id="extracto" 
              name="extracto" 
              required
              rows={2}
              defaultValue={initialData?.extracto}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all resize-none"
              placeholder="Breve resumen de la noticia..."
            ></textarea>
          </div>

          <div>
            <label htmlFor="contenido" className="block text-sm font-bold text-slate-700 mb-1">Contenido Principal</label>
            <textarea 
              id="contenido" 
              name="contenido" 
              required
              rows={12}
              defaultValue={initialData?.contenido}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Cuerpo de la noticia. Por ahora se aceptan textos enriquecidos manualmente o HTML básico."
            ></textarea>
          </div>
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
          <label className="flex items-center cursor-pointer group">
            <input 
              type="checkbox" 
              name="publicada" 
              value="true"
              defaultChecked={initialData ? initialData.publicada : true}
              className="w-5 h-5 rounded border-slate-300 text-cta-rojo focus:ring-cta-rojo transition-colors"
            />
            <span className="ml-2 text-sm font-bold text-slate-700 group-hover:text-slate-900">Publicar inmediatamente</span>
          </label>
          
          <label className="flex items-center cursor-pointer group">
            <input 
              type="checkbox" 
              name="destacada" 
              value="true"
              defaultChecked={initialData?.destacada || false}
              className="w-5 h-5 rounded border-slate-300 text-cta-rojo focus:ring-cta-rojo transition-colors"
            />
            <span className="ml-2 text-sm font-bold text-slate-700 group-hover:text-slate-900">Marcar como Destacada</span>
          </label>
        </div>

        <div className="flex justify-end pt-6">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-cta-rojo hover:bg-cta-rojo-hover disabled:bg-slate-400 text-white px-8 py-3 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Guardando...</>
            ) : (
              <><Save className="w-5 h-5 mr-2" /> Guardar Noticia</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
