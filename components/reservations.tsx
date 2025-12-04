import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, MapPin, Phone } from "lucide-react"

export function Reservations() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-full mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
              Reserve sua mesa!
            </h2>
            <p className="text-muted-foreground text-lg text-balance">Venha para uma experiência inequecivel</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card animate-in slide-in-from-left-4 duration-1000">
              <CardContent className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-6 text-card-foreground">Informação de contato</h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium text-card-foreground mb-1">Endereço</div>
                      <div className="text-muted-foreground">
                        Avenida Waldemar Carlos Pereira, 1140
                        <br />
                        São Paulo, SP
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium text-card-foreground mb-1">Telefone</div>
                      <div className="text-muted-foreground">(11) 2397-5963</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium text-card-foreground mb-1">Funcionamento</div>
                      <div className="text-muted-foreground">
                        Terça-Feira - Quinta-Feira: 17:00 - 22:00
                        <br />
                        Sexta-Feira - Sábado: 17:00 - 23:00
                        <br />
                        Domingo: 16:00 - 21:00
                        <br />
                        Segunda-Feira: Closed
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d685.0326736617648!2d-46.51399931559958!3d-23.54560147501907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-BR!2sbr!4v1764811238939!5m2!1spt-BR!2sbr"  loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-full pl-4 pr-4 rounded-3xl"></iframe>
            </Card>

            <Card className="border-border bg-card animate-in slide-in-from-right-4 duration-1000 delay-300">
              <CardContent className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-6 text-card-foreground">Faça a sua reserva!</h3>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-card-foreground">Nome</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Seu Nome"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-card-foreground">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="seuemail@email.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-card-foreground">Data</label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-card-foreground">Horario</label>
                      <input
                        type="time"
                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-card-foreground">Convidados</label>
                    <select className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>1 Convidado</option>
                      <option>2 Convidado</option>
                      <option>3 Convidado</option>
                      <option>4 Convidado</option>
                      <option>5+ Convidado</option>
                    </select>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Confirmar Reserva
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
