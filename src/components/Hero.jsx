import { Gift, Gamepad2, LampDesk, Smartphone } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      <div className="absolute top-20 left-10 w-80 h-80 bg-yellow-400/20 blur-[120px]" />

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-500/10 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-block px-4 py-2 rounded-full border border-yellow-500/30 text-yellow-400 text-sm">
              Loja de variedades • Lavras/MG
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
              Tudo o que você procura
              <span className="text-yellow-400"> em um só lugar.</span>
            </h1>

            <p className="mt-6 text-zinc-400 text-lg leading-8 max-w-xl">
              Brinquedos, eletrônicos, utilidades domésticas, decoração,
              presentes e muito mais para facilitar o seu dia a dia.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#categorias"
                className="px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition"
              >
                Explorar categorias
              </a>

              <a
                href="#sobre"
                className="px-8 py-4 rounded-xl border border-zinc-700 hover:border-yellow-400 transition"
              >
                Conhecer a loja
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-zinc-800">
              <img
                src="/images/hero.svg"
                alt="Loja de variedades"
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-700 bg-black"
              />
            </div>

            <div className="hidden md:flex absolute -left-8 top-8 bg-[#171717] border border-zinc-800 rounded-2xl p-4 items-center gap-3 shadow-xl">
              <Gift className="text-yellow-400" />
              <div>
                <h4 className="font-semibold">Presentes</h4>
                <p className="text-zinc-500 text-sm">Para todas as ocasiões</p>
              </div>
            </div>

            <div className="hidden md:flex absolute -right-8 top-40 bg-[#171717] border border-zinc-800 rounded-2xl p-4 items-center gap-3 shadow-xl">
              <Smartphone className="text-yellow-400" />
              <div>
                <h4 className="font-semibold">Eletrônicos</h4>
                <p className="text-zinc-500 text-sm">Produtos modernos</p>
              </div>
            </div>

            <div className="hidden md:flex absolute -left-10 bottom-20 bg-[#171717] border border-zinc-800 rounded-2xl p-4 items-center gap-3 shadow-xl">
              <Gamepad2 className="text-yellow-400" />
              <div>
                <h4 className="font-semibold">Brinquedos</h4>
                <p className="text-zinc-500 text-sm">Diversão garantida</p>
              </div>
            </div>

            <div className="hidden md:flex absolute right-5 -bottom-8 bg-[#171717] border border-zinc-800 rounded-2xl p-4 items-center gap-3 shadow-xl">
              <LampDesk className="text-yellow-400" />
              <div>
                <h4 className="font-semibold">Utilidades</h4>
                <p className="text-zinc-500 text-sm">Casa e decoração</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
