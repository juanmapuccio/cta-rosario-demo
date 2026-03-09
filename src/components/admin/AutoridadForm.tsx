"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { createAutoridad, updateAutoridad } from "@/app/admin/autoridades/actions"
import { Save, ArrowLeft, Loader2, UploadCloud, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import imageCompression from "browser-image-compression"
import { toast } from "sonner"

type AutoridadData = {
  id?: string
  nombre: string
  cargo: string
  sector: string
  orden: number
  activa: boolean
  foto?: string | null
}

export function AutoridadForm({ initialData }: { initialData?: AutoridadData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initialData?.foto || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isEditing = !!initialData?.id

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setLoading(true)
      
      toast.promise(
        async () => {
          const options = {
            maxSizeMB: 1, // Photos can be smaller
            maxWidthOrHeight: 800,
            useWebWorker: true,
            fileType: "image/jpeg"
          }
          const compressedFile = await imageCompression(file, options)
          const finalFile = new File([compressedFile], `autoridad-${Date.now()}.jpg`, { type: "image/jpeg" })
          
          setImageFile(finalFile)
          setPreview(URL.createObjectURL(finalFile))
          return finalFile
        },
        {
          loading: 'Optimizando foto...',
          success: 'Foto procesada correctamente',
          error: 'Error al procesar la foto',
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
    
    // Explicitly handle checkboxes
    if (!formData.has("activa")) formData.set("activa", "false")
    
    if (imageFile) {
      formData.set("fotoFile", imageFile)
    }
    // Si borró la foto anterior pero no subió una nueva
    if (!preview && isEditing) {
      formData.set("removeFoto", "true")
    }

    try {
      let result
      if (isEditing) {
        result = await updateAutoridad(initialData.id!, formData)
      } else {
        result = await createAutoridad(formData)
      }

      if (result.success) {
        toast.success(isEditing ? "Registro actualizado con éxito" : "Autoridad registrada correctamente")
        router.push("/admin/autoridades")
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
        <Link href="/admin/autoridades" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Miembro" : "Registrar Autoridad"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificando ficha directiva." : "Añadir un nuevo miembro a la estructura gremial."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="col-span-1 flex flex-col items-center">
            <label className="block text-sm font-bold text-slate-700 mb-3 text-center w-full">Foto de Perfil</label>
            
            {preview ? (
              <div className="relative w-40 h-40 rounded-full bg-slate-100 overflow-hidden border border-slate-200 shadow-sm group">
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
                htmlFor="foto_upload" 
                className="w-40 h-40 rounded-full border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 hover:border-cta-rojo hover:text-cta-rojo hover:bg-red-50 transition-all cursor-pointer shadow-sm"
              >
                <UploadCloud className="w-8 h-8 mb-1" />
                <span className="font-medium text-xs">Subir Foto</span>
              </label>
            )}
            <input 
              type="file" 
              id="foto_upload"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <div className="col-span-1 md:col-span-2 space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-bold text-slate-700 mb-1">Nombre Completo</label>
              <input 
                type="text" 
                id="nombre" 
                name="nombre" 
                required
                defaultValue={initialData?.nombre}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
                placeholder="Ej: Paulo Juncos"
              />
            </div>

            <div>
              <label htmlFor="cargo" className="block text-sm font-bold text-slate-700 mb-1">Cargo</label>
              <input 
                type="text" 
                id="cargo" 
                name="cargo" 
                required
                defaultValue={initialData?.cargo}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
                placeholder="Ej: Secretario General"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="sector" className="block text-sm font-bold text-slate-700 mb-1">Secretaría / Sector</label>
                <input 
                  type="text" 
                  id="sector" 
                  name="sector" 
                  required
                  defaultValue={initialData?.sector}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
                  placeholder="Ej: Comisión Directiva"
                />
              </div>
              
              <div>
                <label htmlFor="orden" className="block text-sm font-bold text-slate-700 mb-1">Orden de Aparición</label>
                <input 
                  type="number" 
                  id="orden" 
                  name="orden" 
                  min="0"
                  required
                  defaultValue={initialData?.orden ?? 0}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all bg-slate-50"
                />
              </div>
            </div>
            
            <div className="pt-2">
              <label className="flex items-center cursor-pointer group">
                <input 
                  type="checkbox" 
                  name="activa" 
                  value="true"
                  defaultChecked={initialData ? initialData.activa : true}
                  className="w-5 h-5 rounded border-slate-300 text-cta-rojo focus:ring-cta-rojo transition-colors"
                />
                <span className="ml-2 text-sm font-bold text-slate-700 group-hover:text-slate-900">Mostrar en el sitio público</span>
              </label>
            </div>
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
              <><Save className="w-5 h-5 mr-2" /> {isEditing ? "Actualizar Registro" : "Guardar Autoridad"}</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
