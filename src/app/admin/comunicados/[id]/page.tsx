import { getComunicadoById } from "@/app/admin/comunicados/actions"
import { ComunicadoForm } from "@/components/admin/ComunicadoForm"
import { notFound } from "next/navigation"

export default async function EditarComunicadoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const comunicado = await getComunicadoById(id)

  if (!comunicado) {
    notFound()
  }

  return <ComunicadoForm initialData={comunicado} />
}
