import { auth } from "@/lib/auth"
import { Sidebar } from "@/components/admin/Sidebar"
import { Header } from "@/components/admin/Header"
import { Toaster } from "sonner"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // Si no hay sesión, mostramos el children tal cual (para la página de login)
  if (!session?.user) {
    return <>{children}</>
  }

  // Si hay sesión, mostramos el layout completo del admin
  return (
    <div className="flex min-h-screen bg-slate-50 flex-col lg:flex-row font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col w-full min-h-screen overflow-hidden">
        <Header user={session.user} />
        <main className="flex-1 overflow-y-auto w-full bg-slate-50 lg:rounded-tl-none p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
          <Toaster position="top-right" richColors closeButton />
        </main>
      </div>
    </div>
  )
}
