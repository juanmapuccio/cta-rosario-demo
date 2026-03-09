"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

type Slide = {
  id: string
  titulo: string
  extracto: string
  imagen: string
  slug: string
  categoria: string
}

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0)

  // Auto-play
  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  function nextSlide() {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  function prevSlide() {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  if (slides.length === 0) {
    // Fallback static hero if no news
    return (
      <section className="relative min-h-[75vh] flex items-center bg-slate-900 border-b-8 border-cta-rojo">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image 
            src="/images/IMG_0681.jpg" 
            alt="Marcha CTA Rosario" 
            fill 
            sizes="100vw"
            className="opacity-40 object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6 font-serif uppercase">
              En defensa de los <span className="text-cta-rojo">derechos</span> de la clase trabajadora
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-sans font-medium">
              Autonomía de los gobiernos, los patrones y los partidos políticos.
            </p>
            <div className="flex gap-4">
              <Link href="/afiliate" className="inline-flex justify-center items-center px-8 py-4 bg-cta-rojo hover:bg-cta-rojo-hover text-white rounded-md font-bold transition-all shadow-lg text-lg uppercase tracking-wider">
                Afiliate a la CTA
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-[75vh] flex items-center bg-slate-900 border-b-8 border-cta-rojo overflow-hidden group">
      
      {/* Slides context */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <div className="absolute inset-0 overflow-hidden bg-slate-900">
            <Image 
              src={slide.imagen} 
              alt={slide.titulo} 
              fill 
              sizes="100vw"
              className={`opacity-50 object-cover transition-transform duration-10000 ease-linear ${index === current ? "scale-110" : "scale-100"}`}
              priority={index === 0}
            />
            {/* Gradient overlay for readability */}
            <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-20 w-full h-full flex flex-col justify-center">
            <div className="max-w-3xl transform transition-all duration-700 translate-y-0 opacity-100">
              
              <div className="inline-block px-3 py-1 bg-cta-rojo text-white text-xs font-bold uppercase tracking-widest mb-6">
                {slide.categoria || "Destacado"}
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-6 font-serif uppercase text-balance drop-shadow-lg">
                {slide.titulo}
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-10 font-sans font-medium line-clamp-3">
                {slide.extracto}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href={`/noticias/${slide.slug}`} 
                  className="inline-flex justify-center items-center px-8 py-4 bg-cta-rojo hover:bg-cta-rojo-hover text-white rounded-md font-bold transition-all duration-300 shadow-lg text-lg uppercase tracking-wider"
                >
                  Leer Nota Principal <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link 
                  href="/institucional" 
                  className="inline-flex justify-center items-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-md font-bold transition-all duration-300 text-lg uppercase tracking-wider"
                >
                  Sobre la CTA
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      {slides.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black/30 hover:bg-cta-rojo text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
          >
            <ChevronLeft className="w-8 h-8 -ml-1" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black/30 hover:bg-cta-rojo text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
          >
            <ChevronRight className="w-8 h-8 -mr-1" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
            {slides.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 h-2 rounded-full ${i === current ? "w-8 bg-cta-rojo" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
