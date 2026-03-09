import { getEventoById } from "@/app/admin/agenda/actions"
import { EventoForm } from "@/components/admin/EventoForm"
import { notFound } from "next/navigation"

export default async function EditarEventoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const evento = await getEventoById(id)

  if (!evento) {
    notFound()
  }

  return <EventoForm initialData={evento} />
}
