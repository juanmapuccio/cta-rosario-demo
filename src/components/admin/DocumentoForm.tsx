"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { createDocumento, updateDocumento } from "@/app/admin/documentos/actions"
import { Save, ArrowLeft, Loader2, Upload, FileText, X } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

type DocumentoData = {
  id?: string
  titulo: string
  descripcion?: string | null
  categoria: string
  archivo: string
}

export function DocumentoForm({ initialData }: { initialData?: DocumentoData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  
  const isEditing = !!initialData?.id

  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error("El archivo excede los 10MB permitidos")
        if (fileInputRef.current) fileInputRef.current.value = ""
        return
      }
      setFile(selectedFile)
    }
  }

  function handleRemoveFile() {
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    
    if (file) {
      formData.set("archivoFile", file)
    } else if (!isEditing) {
      toast.error("Debe seleccionar un archivo (PDF/Word/Excel)")
      setLoading(false)
      return
    }

    try {
      let result
      if (isEditing) {
        result = await updateDocumento(initialData.id!, formData)
      } else {
        result = await createDocumento(formData)
      }

      if (result.success) {
        toast.success(isEditing ? "Documento actualizado" : "Documento subido con éxito")
        router.push("/admin/documentos")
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
        <Link href="/admin/documentos" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">
            {isEditing ? "Editar Documento" : "Subir Documento"}
          </h1>
          <p className="text-slate-500">
            {isEditing ? "Modificar metadatos o reemplazar el archivo." : "Cargar un nuevo PDF, Acta o Balance al archivo oficial."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-8">
        
        {/* Archivo Uploader */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
          <h3 className="text-sm font-bold text-slate-700 mb-4">Archivo Adjunto</h3>
          
          {(file || isEditing) ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between bg-white border border-slate-300 p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="truncate">
                    <p className="font-medium text-slate-900 truncate">
                      {file ? file.name : (initialData?.archivo.split('/').pop() || "Documento actual")}
                    </p>
                    {file && <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>}
                    {!file && isEditing && <p className="text-xs text-slate-500">Archivo guardado en servidor</p>}
                  </div>
                </div>
                {file && (
                  <button type="button" onClick={handleRemoveFile} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full shrink-0">
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              {isEditing && !file && (
                <div className="flex items-center gap-2 mt-2">
                   <label htmlFor="archivoFile" className="text-sm font-medium text-cta-rojo hover:underline cursor-pointer flex items-center">
                     <Upload className="w-4 h-4 mr-1" /> Reemplazar archivo...
                   </label>
                   <input 
                     type="file" 
                     id="archivoFile" 
                     ref={fileInputRef}
                     onChange={handleFileChange} 
                     accept=".pdf,.doc,.docx,.xls,.xlsx" 
                     className="hidden" 
                   />
                </div>
              )}
            </div>
          ) : (
            <div>
              <label 
                htmlFor="archivoFile" 
                className="w-full h-32 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:border-cta-rojo hover:bg-red-50 hover:text-cta-rojo transition-all cursor-pointer bg-white"
              >
                <Upload className="w-8 h-8 mb-2" />
                <span className="font-medium">Seleccionar o arrastrar archivo</span>
                <span className="text-xs mt-1">PDF, DOC, XLS (Max. 10MB)</span>
              </label>
              <input 
                type="file" 
                id="archivoFile" 
                ref={fileInputRef}
                onChange={handleFileChange} 
                accept=".pdf,.doc,.docx,.xls,.xlsx" 
                className="hidden" 
              />
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="titulo" className="block text-sm font-bold text-slate-700 mb-1">Título del Documento</label>
            <input 
              type="text" 
              id="titulo" 
              name="titulo" 
              required
              defaultValue={initialData?.titulo}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all"
              placeholder="Ej: Acta Paritaria 2026"
            />
          </div>

          <div>
            <label htmlFor="categoria" className="block text-sm font-bold text-slate-700 mb-1">Categoría</label>
            <select 
              id="categoria" 
              name="categoria" 
              required
              defaultValue={initialData?.categoria || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all bg-white"
            >
              <option value="" disabled>Seleccione una categoría</option>
              <option value="institucional">Institucional / Memoria / Balance</option>
              <option value="paritarias">Paritarias / Actas</option>
              <option value="legales">Normativas Legales</option>
              <option value="afiliacion">Formularios de Afiliación</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          <div>
            <label htmlFor="descripcion" className="block text-sm font-bold text-slate-700 mb-1">Descripción (Opcional)</label>
            <textarea 
              id="descripcion" 
              name="descripcion" 
              rows={3}
              defaultValue={initialData?.descripcion || ""}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo transition-all resize-none"
              placeholder="Breve reseña sobre el contenido del archivo..."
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
              <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> {(file && !isEditing) ? "Subiendo..." : "Guardando..."}</>
            ) : (
              <><Save className="w-5 h-5 mr-2" /> {isEditing ? "Actualizar Datos" : "Subir Archivo"}</>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
