import { getAutoridadById } from "@/app/admin/autoridades/actions"
import { AutoridadForm } from "@/components/admin/AutoridadForm"
import { notFound } from "next/navigation"

export default async function EditarAutoridadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const autoridad = await getAutoridadById(id)

  if (!autoridad) {
    notFound()
  }

  return <AutoridadForm initialData={autoridad} />
}
