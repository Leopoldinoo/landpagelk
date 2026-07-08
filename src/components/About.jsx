import { ShieldCheck, Package, HeartHandshake } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Qualidade",
      description:
        "Produtos selecionados para oferecer praticidade e confiança.",
    },
    {
      icon: Package,
      title: "Variedade",
      description:
        "Diversas categorias reunidas em um só lugar para sua comodidade.",
    },
    {
      icon: HeartHandshake,
      title: "Atendimento",
      description: "Compromisso em oferecer a melhor experiência aos clientes.",
    },
  ];

  return (
    <section id="sobre" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-60 h-60 bg-yellow-400/10 blur-[100px]" />

            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80"
              alt="Lojas LK"
              className="relative w-full h-[550px] object-cover rounded-3xl border border-zinc-800"
            />
          </div>

          <div>
            <span className="text-yellow-400 uppercase tracking-widest text-sm">
              Sobre a LK
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Uma loja completa para o seu dia a dia.
            </h2>

            <p className="text-zinc-400 text-lg leading-8 mt-6">
              A Lojas LK oferece uma ampla variedade de produtos para atender
              diferentes necessidades, desde utilidades domésticas até
              brinquedos, eletrônicos, presentes e papelaria.
            </p>

            <p className="text-zinc-400 text-lg leading-8 mt-6">
              Nosso objetivo é proporcionar praticidade, economia e qualidade,
              reunindo em um só lugar tudo aquilo que faz parte da rotina das
              famílias.
            </p>

            <div className="grid gap-4 mt-10">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex gap-4 p-5 rounded-2xl bg-[#171717] border border-zinc-800 hover:border-yellow-400/40 transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center flex-shrink-0">
                      <Icon size={22} className="text-black" />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">{feature.title}</h3>

                      <p className="text-zinc-400 mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
