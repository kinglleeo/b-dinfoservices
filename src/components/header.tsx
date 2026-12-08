"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { useSite } from "./site-context";

const primaryNavLinks = [
  { href: "#funcionalidades", label: "Sistema" },
];

const secondaryNavLinks = [
  { href: "#comandas", label: "Institucional" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#parceiros", label: "Parceiros" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const { openQuoteModal } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-nav border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-brand-500/10 group-hover:scale-105 transition-transform">
              <img src="/logo.png" alt="bed InfoServices"/>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-white leading-none">
                bed <span className="font-normal text-zinc-300">InfoServices</span>
              </span>
              <span className="text-[11px] text-brand-400 font-medium tracking-wider uppercase mt-0.5">
                Gestão Inteligente
              </span>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
            {primaryNavLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-brand-400 transition-colors">
                {link.label}
              </a>
            ))}
            {secondaryNavLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-brand-400 transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="lg:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-brand-500 transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-white/10 px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {primaryNavLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={closeMenu} className="px-3 py-2.5 rounded-xl text-zinc-200 hover:bg-white/5 font-medium text-sm">
                {link.label}
              </a>
            ))}
            {secondaryNavLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={closeMenu} className="px-3 py-2.5 rounded-xl text-zinc-200 hover:bg-white/5 font-medium text-sm">
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <a href="tel:4635631500" className="flex items-center justify-center gap-2 text-sm font-semibold text-white py-3 rounded-xl bg-white/5 border border-white/10">
              <Phone className="w-4 h-4 text-brand-500" />
              <span>(46) 3563 1500</span>
            </a>
            <button onClick={() => { closeMenu(); openQuoteModal("Geral"); }} className="w-full bg-brand-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-brand-500/25">
              Venha Conversar Conosco
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
