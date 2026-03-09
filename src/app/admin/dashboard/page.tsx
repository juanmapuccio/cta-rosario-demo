export const dynamic = 'force-dynamic'

import { requireRole } from "@/lib/utils/roles"

export default async function AdminDashboard() {
  const user = await requireRole(["ADMIN", "EDITOR"])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold font-serif text-cta-rojo mb-4">Dashboard</h1>
      <p className="text-gray-600">Bienvenido al panel de administración, {user.name}.</p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">📰</span>
          </div>
          <h2 className="text-lg font-bold text-gray-800">Noticias</h2>
          <p className="text-sm text-gray-500 mt-1">Gestionar novedades</p>
        </div>
        
        {user.role === 'ADMIN' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center opacity-50">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h2 className="text-lg font-bold text-gray-800">Usuarios</h2>
            <p className="text-sm text-gray-500 mt-1">Gestionar editores</p>
          </div>
        )}
      </div>
    </div>
  )
}
