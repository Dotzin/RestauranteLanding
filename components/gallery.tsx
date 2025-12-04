export function Gallery() {
  const images = ["/restaurant-interior-elegant-dining-room.jpg", "/gourmet-food-plating-fine-dining.jpg", "/wine-cellar-restaurant-bottles.jpg"]

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
            Com a amciência em outro nível!
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Pise em um mundo da comida tradicional Brasileira!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div key={index} className={`relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-700 delay-${index * 200 + 400}`}>
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
