"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="font-serif text-2xl font-bold text-foreground">Restaurante Maringá</div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Sobre
            </a>
            <a href="#menu" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Menu
            </a>
            <a href="#gallery" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Galeria
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </a>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Agente uma mesa!</Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0 py-0'} flex flex-col gap-4 border-t border-border`}>
          <a href="#about" className={`text-sm text-muted-foreground hover:text-foreground transition-colors ${isOpen ? 'animate-in slide-in-from-top-2 duration-300 delay-100' : 'animate-out slide-out-to-top-2 duration-300'}`}>
            Sobre
          </a>
          <a href="#menu" className={`text-sm text-muted-foreground hover:text-foreground transition-colors ${isOpen ? 'animate-in slide-in-from-top-2 duration-300 delay-200' : 'animate-out slide-out-to-top-2 duration-300'}`}>
            Menu
          </a>
          <a href="#gallery" className={`text-sm text-muted-foreground hover:text-foreground transition-colors ${isOpen ? 'animate-in slide-in-from-top-2 duration-300 delay-300' : 'animate-out slide-out-to-top-2 duration-300'}`}>
            Galeria
          </a>
          <a href="#contact" className={`text-sm text-muted-foreground hover:text-foreground transition-colors ${isOpen ? 'animate-in slide-in-from-top-2 duration-300 delay-400' : 'animate-out slide-out-to-top-2 duration-300'}`}>
            Contato
          </a>
          <Button className={`bg-primary text-primary-foreground hover:bg-primary/90 w-full ${isOpen ? 'animate-in slide-in-from-top-2 duration-300 delay-500' : 'animate-out slide-out-to-top-2 duration-300'}`}>Book a Table</Button>
        </nav>
      </div>
    </header>
  )
}
