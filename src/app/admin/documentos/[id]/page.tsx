import { getDocumentoById } from "@/app/admin/documentos/actions"
import { DocumentoForm } from "@/components/admin/DocumentoForm"
import { notFound } from "next/navigation"

export default async function EditarDocumentoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const documento = await getDocumentoById(id)

  if (!documento) {
    notFound()
  }

  return <DocumentoForm initialData={documento} />
}
