import { UsuarioForm } from "@/components/admin/UsuarioForm"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function CrearUsuarioPage() {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") {
    redirect("/admin/dashboard")
  }

  return <UsuarioForm />
}
