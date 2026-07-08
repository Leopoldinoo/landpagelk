"use client";

import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    {
      name: "Início",
      href: "#hero",
    },
    {
      name: "Categorias",
      href: "#categorias",
    },
    {
      name: "Destaques",
      href: "#destaques",
    },
    {
      name: "Sobre",
      href: "#sobre",
    },
    {
      name: "Contato",
      href: "#contato",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-xl border-b border-yellow-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-yellow-400 flex items-center justify-center">
            <ShoppingBag className="text-black" size={22} />
          </div>

          <div>
            <h1 className="font-bold text-xl text-white">LOJAS</h1>

            <p className="text-yellow-400 font-bold -mt-1">LK</p>
          </div>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-zinc-300 hover:text-yellow-400 transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Botão */}
        <a
          href="#destaques"
          className="hidden md:flex items-center px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
        >
          Ver Produtos
        </a>

        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#111111] border-t border-zinc-800">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 text-zinc-300 hover:text-yellow-400 hover:bg-zinc-900 transition"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
