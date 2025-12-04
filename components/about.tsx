export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-4 duration-1000">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground text-balance">
              Nossa Jornada na Culinária
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              Por muito tempo sentimos a falta da presenca de um restaurante que trouxesse a essencia do pico da culinária no bairo do Jardim Maringá
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              Nossos chefes estão classificados dentre os melhores de São Paulo
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <div className="font-serif text-4xl font-bold text-primary mb-2">15+</div>
                <div className="text-sm text-muted-foreground">Anos de Excelencia</div>
              </div>
              <div>
                <div className="font-serif text-4xl font-bold text-primary mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Pratos vencedores de Prêmios</div>
              </div>
            </div>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden animate-in fade-in slide-in-from-right-4 duration-1000 delay-300">
            <img src="/chef-preparing-gourmet-dish-in-professional-kitche.jpg" alt="Chef preparing dish" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
