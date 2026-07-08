"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative bg-black py-24 px-6 overflow-hidden"
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-yellow-400/20 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Entre em <span className="text-yellow-400">Contato</span>
          </h2>

          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Venha conhecer a Lojas LK e encontre produtos com qualidade, estilo
            e os melhores preços.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-zinc-950 border border-yellow-400/20 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-8">
              Informações da loja
            </h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-yellow-400 p-3 rounded-xl">
                  <MapPin className="text-black" />
                </div>

                <div>
                  <p className="text-white font-semibold">Endereço</p>

                  <p className="text-gray-400">Lavras - Minas Gerais</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-yellow-400 p-3 rounded-xl">
                  <Phone className="text-black" />
                </div>

                <div>
                  <p className="text-white font-semibold">Telefone</p>

                  <p className="text-gray-400">(35) 00000-0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-yellow-400 p-3 rounded-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-black"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm5 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm6.5-.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                  </svg>
                </div>

                <div>
                  <p className="text-white font-semibold">Instagram</p>

                  <p className="text-gray-400">@lojaslk</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-yellow-400 p-3 rounded-xl">
                  <Clock className="text-black" />
                </div>

                <div>
                  <p className="text-white font-semibold">Horário</p>

                  <p className="text-gray-400">Segunda à sábado</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden border border-yellow-400/20 shadow-xl min-h-[400px]"
          >
            <iframe
              className="w-full h-full min-h-[400px]"
              src="https://www.google.com/maps?q=Lavras%20MG&output=embed"
              loading="lazy"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
