import { ArrowRight } from "lucide-react";

const products = [
  {
    name: "Caixa de Som Bluetooth",
    category: "Eletrônicos",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80",
    badge: "Oferta",
  },
  {
    name: "Kit Papelaria",
    category: "Papelaria",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
    badge: "Novo",
  },
  {
    name: "Brinquedos Educativos",
    category: "Brinquedos",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
    badge: "Destaque",
  },
  {
    name: "Itens para Cozinha",
    category: "Utilidades",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    badge: "Popular",
  },
];

export default function FeaturedProducts() {
  return (
    <section id="destaques" className="py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14">
          <div>
            <span className="text-yellow-400 uppercase tracking-widest text-sm">
              Destaques
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Produtos em evidência
            </h2>
          </div>

          <p className="text-zinc-400 mt-4 lg:mt-0 max-w-md">
            Conheça alguns dos produtos mais procurados pelos clientes da LK.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="group bg-[#171717] rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-400/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(255,208,0,0.15)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  {product.badge}
                </span>
              </div>

              <div className="p-6">
                <span className="text-yellow-400 text-sm">
                  {product.category}
                </span>

                <h3 className="text-xl font-bold mt-2">{product.name}</h3>

                <button className="mt-6 flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition">
                  Saiba mais
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
