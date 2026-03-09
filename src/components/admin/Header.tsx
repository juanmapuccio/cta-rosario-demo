"use client"

import { signOut } from "next-auth/react"
import { LogOut, User as UserIcon, Menu } from "lucide-react"

interface HeaderProps {
  user?: {
    name?: string | null
    email?: string | null
    role?: string | null
  }
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-20 shadow-sm rounded-tr-2xl">
      <div className="flex items-center">
        {/* Mobile menu button */}
        <button className="lg:hidden mr-4 p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden sm:block">
          <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
            Sesión activa
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden md:flex flex-col items-end mr-2">
          <span className="text-sm font-bold text-gray-800">{user?.name || "Administrador"}</span>
          <span className="text-xs font-medium text-cta-rojo bg-red-50 px-2 py-0.5 rounded-full mt-0.5">
            {user?.role || "ADMIN"}
          </span>
        </div>
        
        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 text-slate-600">
          <UserIcon className="w-5 h-5" />
        </div>

        <div className="h-8 w-px bg-gray-200 mx-2"></div>

        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center space-x-2 text-gray-500 hover:text-cta-rojo transition-colors p-2 rounded-lg hover:bg-red-50 group"
          title="Cerrar sesión"
        >
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline text-sm font-medium">Salir</span>
        </button>
      </div>
    </header>
  )
}
