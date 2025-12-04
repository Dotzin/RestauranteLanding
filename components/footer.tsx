export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">Restaurante Maringá</h3>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed">
                Cozinha Paulista excepcional e elegante
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#about"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Sobre
                  </a>
                </li>
                <li>
                  <a
                    href="#menu"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Galeria
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Horario de Funcionamento</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/80">
                <li>Ter - Qui: 17:00 - 22:00</li>
                <li>Sex - Sáb: 17:00 PM - 23:00</li>
                <li>Dom: 16:00 PM - 21:00 PM</li>
                <li>Seg: Fechado</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Conecte-se Conosco!</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                  >
                    Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/60">
            <p>© Restaurante Maringa. 2025</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
