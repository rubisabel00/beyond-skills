"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Orbit, X } from "lucide-react";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Potencial", href: "#potencial" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Tecnología", href: "#tecnologia" },
  { label: "Impacto", href: "#impacto" },
];

export default function MainNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="fixed left-4 right-4 top-4 z-50
    rounded-full
    border border-white/70
    bg-white/65
    backdrop-blur-2xl
    shadow-[0_8px_32px_rgba(15,23,42,0.07)]
    lg:left-8 lg:right-8"
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-[72px] max-w-[1680px] items-center justify-between px-6 lg:px-10"
      >
        <a href="#inicio" className="flex items-center gap-3">
          <Orbit size={38} className="text-[#15803D]" />

          <div className="text-lg font-bold leading-none text-[#172B36]">
            BEYOND SKILLS
            <span className="block text-[#15803D]">XR</span>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-[#15803D]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#experiencia"
          className="hidden items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] lg:flex"
        >
          Vivir la experiencia
          <ArrowUpRight size={18} />
        </a>

        <button
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 text-[#172B36] lg:hidden"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-5
  rounded-b-3xl
  bg-white/95 p-6
  lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#experiencia"
            onClick={() => setIsOpen(false)}
            className="rounded-full bg-[#15803D] p-3 text-center text-white"
          >
            Vivir la experiencia
          </a>
        </div>
      )}
    </header>
  );
}
