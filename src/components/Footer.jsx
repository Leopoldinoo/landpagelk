"use client";

import { MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-yellow-400/20 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-3xl font-black text-white">
              LOJAS
              <span className="text-yellow-400">LK</span>
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Moda, qualidade e estilo em um só lugar. Produtos escolhidos para
              entregar sempre a melhor experiência aos nossos clientes.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-5">Navegação</h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#inicio" className="hover:text-yellow-400 transition">
                  Início
                </a>
              </li>

              <li>
                <a
                  href="#produtos"
                  className="hover:text-yellow-400 transition"
                >
                  Produtos
                </a>
              </li>

              <li>
                <a href="#sobre" className="hover:text-yellow-400 transition">
                  Sobre nós
                </a>
              </li>

              <li>
                <a href="#contato" className="hover:text-yellow-400 transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-5">Fale conosco</h3>

            <div className="space-y-4 text-gray-400">
              <div className="flex gap-3 items-center">
                <MapPin size={20} className="text-yellow-400" />

                <span>Lavras - MG</span>
              </div>

              <div className="flex gap-3 items-center">
                <Phone size={20} className="text-yellow-400" />

                <span>(35) 00000-0000</span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <motion.a
                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                }}
                href="#"
                aria-label="Instagram"
                className="
                bg-yellow-400
                p-3
                rounded-xl
                text-black
                flex items-center justify-center
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm5 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm6.5-.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{
                  scale: 1.15,
                  rotate: -5,
                }}
                href="#"
                aria-label="Facebook"
                className="
                bg-yellow-400
                p-3
                rounded-xl
                text-black
                flex items-center justify-center
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12a10 10 0 1 0-11.5 9.9V14.9h-2.9v-3.1h2.9V9.7c0-2.9 1.7-4.5 4.3-4.5 1.2 0 2.5.2 2.5.2v2.7h-1.4c-1.4 0-1.8.9-1.8 1.8v2.1h3.1l-.5 3.1h-2.6v7A10 10 0 0 0 22 12z" />
                </svg>
              </motion.a>
            </div>
          </div>
        </div>

        <div
          className="
          mt-12
          pt-6
          border-t
          border-white/10
          text-center
          text-gray-500
          text-sm
          "
        >
          © {new Date().getFullYear()} Lojas LK. Todos os direitos reservados.
        </div>
      </motion.div>
    </footer>
  );
}
