import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

type Role = "ADMIN" | "EDITOR"

export async function requireRole(allowedRoles: Role[] | Role) {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/admin/login")
  }

  const userRole = session.user.role as Role
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]

  if (!roles.includes(userRole)) {
    // Podríamos redirigir a una página de "No tienes permisos"
    // Pero por simplicidad en el admin, enviamos al dashboard
    redirect("/admin/dashboard")
  }

  return session.user
}
