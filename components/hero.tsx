"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export function Hero() {
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.scrollY
        imageRef.current.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src="/elegant-restaurant.png"
          alt="Restaurant interior"
          className="w-full h-full object-cover transition-transform duration-0"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance animate-in fade-out slide-in-from-bottom-4 duration-1000">Maringá</h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 text-white/90 leading-relaxed text-balance max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          Onde a Culinária encontra o Jardim Maringá
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base cursor-pointer">
            Reserve sua mesa
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-base backdrop-blur-sm cursor-pointer"
          >
            Ver Menu
          </Button>
        </div>
      </div>
    </section>
  )
}
