import {
  Gift,
  Smartphone,
  Gamepad2,
  Home,
  BookOpen,
  CookingPot,
} from "lucide-react";

const categories = [
  {
    title: "Presentes",
    icon: Gift,
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Eletrônicos",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Brinquedos",
    icon: Gamepad2,
    image:
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Utilidades",
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Papelaria",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cozinha",
    icon: CookingPot,
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Categories() {
  return (
    <section id="categorias" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-yellow-400 uppercase tracking-widest text-sm">
            Categorias
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Encontre tudo o que precisa
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl mx-auto">
            Uma enorme variedade de produtos para sua casa, trabalho, lazer e
            dia a dia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="group relative overflow-hidden rounded-3xl h-[280px] cursor-pointer"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                <div className="absolute inset-0 border border-zinc-800 rounded-3xl group-hover:border-yellow-400/60 transition" />

                <div className="absolute bottom-0 left-0 p-6">
                  <div className="w-14 h-14 rounded-xl bg-yellow-400 flex items-center justify-center mb-4">
                    <Icon size={26} className="text-black" />
                  </div>

                  <h3 className="text-2xl font-bold">{category.title}</h3>

                  <p className="text-zinc-300 mt-2">Explore nossa seleção.</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
