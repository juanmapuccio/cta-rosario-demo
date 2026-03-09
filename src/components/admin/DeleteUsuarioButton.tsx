"use client"

import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useTransition } from "react"
import { deleteUsuario } from "@/app/admin/usuarios/actions"

export function DeleteUsuarioButton({ id, currentUserId }: { id: string, currentUserId: string }) {
  const [isPending, startTransition] = useTransition()
  
  const isSelf = id === currentUserId

  function handleDelete() {
    if (isSelf) {
      toast.error("No puedes eliminar tu propia cuenta de administrador.")
      return
    }

    toast.custom((t) => (
      <div className="bg-white border border-slate-200 shadow-xl rounded-xl p-4 flex flex-col gap-3 w-80">
        <div className="font-bold text-slate-900">¿Eliminar este usuario?</div>
        <p className="text-sm text-slate-500">Esta acción no se puede deshacer y el usuario perderá el acceso al panel.</p>
        <div className="flex justify-end gap-2 mt-2">
          <button 
            onClick={() => toast.dismiss(t)}
            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={() => {
              toast.dismiss(t)
              startTransition(async () => {
                const result = await deleteUsuario(id)
                if (result.success) {
                  toast.success("Usuario eliminado correctamente")
                } else {
                  toast.error(result.error || "No se pudo eliminar")
                }
              })
            }}
            className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    ), { duration: Infinity })
  }

  return (
    <button 
      type="button"
      onClick={handleDelete}
      disabled={isPending || isSelf}
      className={`p-2 rounded-lg transition-colors ${
        isSelf 
          ? "text-slate-300 cursor-not-allowed opacity-50" 
          : "text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50"
      }`}
      title={isSelf ? "No puedes eliminarte a ti mismo" : "Eliminar usuario"}
    >
      <Trash2 className="w-5 h-5" />
    </button>
  )
}
