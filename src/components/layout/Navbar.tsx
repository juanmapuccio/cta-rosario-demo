"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import Image from "next/image"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Noticias", href: "/noticias" },
    { 
      name: "Institucional", 
      href: "/institucional",
      sublinks: [
        { name: "¿Quiénes Somos?", href: "/institucional/quienes-somos" },
        { name: "Nuestra Historia", href: "/institucional/nuestra-historia" },
        { name: "Transparencia", href: "/institucional" }
      ]
    },
    { name: "Formación", href: "/formacion-sindical" },
    { name: "Autoridades", href: "/autoridades" },
    { name: "Agenda", href: "/agenda" },
    { name: "Afiliate", href: "/afiliate" },
    { name: "Contacto", href: "/contacto" },
  ]

  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="shrink-0 flex items-center gap-4 group py-2">
              <div className="relative h-12 md:h-14 w-auto flex items-center justify-center transition-transform group-hover:scale-105">
                <Image
                  src="/images/logopeltre.png"
                  alt="CTA Autónoma Regional Rosario Logo"
                  width={150}
                  height={60}
                  className="object-contain h-full w-auto mix-blend-multiply drop-shadow-sm"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center border-l-2 border-slate-200/50 pl-4 py-1">
                <span className="text-xl md:text-2xl font-bold text-[#1E4A96] leading-none mb-1 tracking-tight group-hover:text-cta-rojo transition-colors">CTA Autónoma</span>
                <span className="text-[11px] font-bold text-slate-500 leading-none tracking-[0.15em] uppercase">Regional Rosario</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className={`text-sm font-semibold transition-colors hover:text-cta-rojo relative flex items-center gap-1 py-2 ${
                    pathname === link.href || pathname.startsWith(link.href + '/') && link.href !== '/' ? "text-cta-rojo" : "text-slate-700"
                  }`}
                >
                  {link.name}
                  {link.sublinks && (
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                  {link.name === "Afiliate" && (
                    <span className="absolute -top-1 -right-3 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cta-rojo opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-cta-rojo"></span>
                    </span>
                  )}
                  <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-cta-rojo transform origin-left transition-transform duration-300 ease-out ${
                    pathname === link.href || pathname.startsWith(link.href + '/') && link.href !== '/' ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}></span>
                </Link>
                {link.sublinks && (
                  <div className="absolute left-0 top-full mt-2 w-48 rounded-xl bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-100 transform origin-top translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                    <div className="py-2">
                      {link.sublinks.map((sublink) => (
                        <Link
                          key={sublink.name}
                          href={sublink.href}
                          className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-cta-rojo font-medium transition-colors"
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cta-rojo"
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen border-b border-gray-100 shadow-lg' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-4 space-y-2 bg-white">
          {navLinks.map((link) => (
            <div key={link.name}>
              <Link
                href={link.href}
                onClick={() => !link.sublinks && setIsOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-colors flex justify-between items-center ${
                  pathname === link.href || pathname.startsWith(link.href + '/') && link.href !== '/'
                    ? "bg-red-50 text-cta-rojo"
                    : "text-slate-700 hover:text-cta-rojo hover:bg-slate-50"
                }`}
              >
                {link.name}
                {link.sublinks && (
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>
              {link.sublinks && (
                <div className="pl-8 pr-4 py-2 space-y-2 mt-1">
                  {link.sublinks.map((sublink) => (
                    <Link
                      key={sublink.name}
                      href={sublink.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-2 text-sm text-slate-600 hover:text-cta-rojo font-medium"
                    >
                      {sublink.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
