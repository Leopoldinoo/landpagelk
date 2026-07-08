import { Package, Users, Store, Grid2X2 } from "lucide-react";

const stats = [
  {
    icon: Package,
    number: "+5.000",
    label: "Produtos",
  },
  {
    icon: Users,
    number: "+1.000",
    label: "Clientes Atendidos",
  },
  {
    icon: Store,
    number: "+10",
    label: "Anos de Experiência",
  },
  {
    icon: Grid2X2,
    number: "+20",
    label: "Categorias",
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-yellow-400/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="text-yellow-400 uppercase tracking-widest text-sm">
            Nossos números
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Confiança construída todos os dias
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl mx-auto">
            Uma loja completa com variedade, qualidade e atendimento para toda a
            família.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-[#171717] border border-zinc-800 rounded-3xl p-8 text-center hover:border-yellow-400/50 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-yellow-400 flex items-center justify-center mb-5">
                  <Icon size={28} className="text-black" />
                </div>

                <h3 className="text-4xl font-extrabold text-yellow-400">
                  {stat.number}
                </h3>

                <p className="text-zinc-400 mt-3">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
