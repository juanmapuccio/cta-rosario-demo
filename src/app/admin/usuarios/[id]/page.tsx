import { getUsuarioById } from "@/app/admin/usuarios/actions"
import { UsuarioForm } from "@/components/admin/UsuarioForm"
import { notFound, redirect } from "next/navigation"
import { auth } from "@/lib/auth"

export default async function EditarUsuarioPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") {
    redirect("/admin/dashboard")
  }

  const { id } = await params
  const usuario = await getUsuarioById(id)

  if (!usuario) {
    notFound()
  }

  return <UsuarioForm initialData={usuario as Parameters<typeof UsuarioForm>[0]["initialData"]} /> // using type inference because password is omitted from backend payload securely
}
