"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

import { runAdminSeedAction } from "../actions"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [seedLoading, setSeedLoading] = useState(false)
  const [seedMessage, setSeedMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSeedMessage("")

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false
      })

      if (res?.error) {
        setError("Credenciales incorrectas")
        setLoading(false)
        return
      }

      router.push("/admin/dashboard")
      router.refresh()
    } catch {
      setError("Ocurrió un error inesperado")
      setLoading(false)
    }
  }

  const handleSeed = async () => {
    setSeedLoading(true)
    setSeedMessage("")
    setError("")
    try {
      const res = await runAdminSeedAction()
      if (res.success) {
        setSeedMessage(res.message)
      } else {
        setError(res.message)
      }
    } catch {
      setError("Error de red al intentar inicializar")
    } finally {
      setSeedLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 relative">
      <div className="absolute top-4 right-4">
        {/* Helper tool for initialization since CLI is failing on Windows/Node */}
        <button 
          onClick={handleSeed} 
          disabled={seedLoading}
          className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-300 disabled:opacity-50"
        >
          {seedLoading ? "Inicializando..." : "Inicializar Admin Default"}
        </button>
      </div>

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border-t-4 border-cta-rojo">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold font-serif text-cta-rojo">CTA Rosario</h1>
          <p className="text-gray-500 mt-2">Panel de Administración</p>
        </div>

        {error && (
          <div className="bg-red-50 text-cta-rojo p-3 rounded-lg mb-4 text-sm font-medium border border-red-200">
            {error}
          </div>
        )}

        {seedMessage && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-4 text-sm font-medium border border-green-200">
             {seedMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo outline-none transition-all"
              placeholder="admin@ctarosario.org.ar"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cta-rojo focus:border-cta-rojo outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cta-rojo text-white py-2.5 rounded-lg hover:bg-cta-rojo-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {loading ? "Ingresando..." : "Ingresar al Panel"}
          </button>
        </form>
      </div>
    </div>
  )
}
