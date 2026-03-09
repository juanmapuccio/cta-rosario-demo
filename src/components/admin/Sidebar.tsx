"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Newspaper, 
  CalendarDays, 
  UsersRound, 
  FileText, 
  AlertCircle 
} from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Noticias", href: "/admin/noticias", icon: Newspaper },
    { name: "Agenda", href: "/admin/agenda", icon: CalendarDays },
    { name: "Autoridades", href: "/admin/autoridades", icon: UsersRound },
    { name: "Comunicados", href: "/admin/comunicados", icon: AlertCircle },
    { name: "Documentos", href: "/admin/documentos", icon: FileText },
    { name: "Usuarios", href: "/admin/usuarios", icon: UsersRound },
  ]

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 shrink-0 hidden lg:flex flex-col rounded-l-2xl shadow-xl z-10 transition-all duration-300">
      <div className="h-20 flex items-center justify-center border-b border-slate-800">
        <h2 className="text-xl font-bold font-serif text-white tracking-wide">
          <span className="text-cta-rojo">CTA</span> Rosario
        </h2>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? "bg-cta-rojo text-white font-medium shadow-md" 
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-white transition-colors"}`} />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        Panel v1.0 • CTA Rosario
      </div>
    </aside>
  )
}
