'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const dishes = [
  {
    name: "Mini acarajés com camarão VG",
    description: "servidos com geleia de pimenta artesanal e vinagrete de manga.",
    price: "RR$22",
    image: "/Pratos/Mini-acaraje.jpg",
  },
  {
    name: "Bolinhos de Feijoada",
    description: "servido com espuma de couve e farofa de bacon crocante.",
    price: "R$25",
    image: "/Pratos/bolinho-de-feijoada.jpg",
  },
  {
    name: "Ceviche de Tucupi com Jambu",
    description: "Peixe fresco curado no tucupi amazônico, servido com folhas de jambu e notas cítricas.",
    price: "R$48",
    image: "/Pratos/ceviche-de-tucupi.jpg",
  },
  {
    name: "Pão de Queijo Trufado",
    description: "Mini pães de queijo recheados com creme de queijo trufado, delicadamente gratinados.",
    price: "R$16",
    image: "/Pratos/pao-de-queijo.jpg",
  },
  {
    name: "Bacalhau à Moda Brasileira",
    description: "Bacalhau desfiado com legumes e feijão com couve, inspirado na tradição brasileira, finalizado com azeite aromático.",
    price: "R$38",
    image: "/Pratos/bacalhau.jpg",
  },
  {
    name: "Galinha Caipira Confitada",
    description: "Galinha caipira cozida lentamente em baixa temperatura, acompanhada de purê de mandioquinha e farofa de castanhas.",
    price: "R$32",
    image: "/Pratos/galinha-caipira.jpg",
  },
  {
    name: "Peixe Amazônico Selado",
    description: "Filet de peixe da Amazônia selado, servido com redução de tucupi e chips de jambu crocantes.",
    price: "R$65",
    image: "/Pratos/peixe-amazonico.jpg",
  }
]

export function MenuHighlights() {
  const [isOpen, setIsOpen] = useState(false)

  const initialDishes = dishes.slice(0, 4)
  const additionalDishes = dishes.slice(4)

  return (
    <section id="menu" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Nossos Pratos Principais
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Explore a obra prima da culinária com nossa seleção de nossos melhores pratos
          </p>
        </div>

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {initialDishes.map((dish, index) => (
              <Card key={dish.name} className={`overflow-hidden hover:shadow-lg transition-shadow border-border bg-card animate-in fade-in slide-in-from-bottom-4 duration-700 delay-${index * 100}`}>
                <div className="aspect-square overflow-hidden">
                  <img
                    src={dish.image || "/placeholder.svg"}
                    alt={dish.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-bold text-card-foreground">{dish.name}</h3>
                    <span className="font-serif text-lg text-primary font-semibold">{dish.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{dish.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <CollapsibleContent className="group transition-all duration-500 ease-in-out">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-6 group-data-[state=open]:animate-in fade-in slide-in-from-bottom-4 duration-700">
              {additionalDishes.map((dish, index) => (
                <Card key={dish.name} className={`overflow-hidden hover:shadow-lg transition-shadow border-border bg-card group-data-[state=open]:animate-in fade-in slide-in-from-bottom-4 duration-700 delay-${index * 100 + 400}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={dish.image || "/placeholder.svg"}
                      alt={dish.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-xl font-bold text-card-foreground">{dish.name}</h3>
                      <span className="font-serif text-lg text-primary font-semibold">{dish.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{dish.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CollapsibleContent>

          <div className="text-center mt-12">
            <CollapsibleTrigger className="inline-block text-primary hover:text-primary/80 font-medium transition-colors cursor-pointer">
              {isOpen ? "Ver Menos " : "Ver Mais "}
              <span className={`inline-block transition-transform duration-300 ${isOpen ? 'rotate-270' : 'rotate-0'}`}>
                {isOpen ? "→" : "→"}
              </span>
            </CollapsibleTrigger>
          </div>
        </Collapsible>
      </div>
    </section>
  )
}
