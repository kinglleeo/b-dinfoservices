"use client";

import { Mail, MessageCircle, Phone, Utensils, Wine } from "lucide-react";
import { useSite } from "./site-context";

export function Footer() {
  const { setFilter, openQuoteModal } = useSite();

  return (
    <footer id="contato" className="bg-white border-t border-zinc-200 text-zinc-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-500 text-white font-display font-extrabold flex items-center justify-center text-sm">
                BeD
              </div>
              <span className="font-display font-extrabold text-lg text-zinc-900">BeD Info Services</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Sistemas personalizados para transformar a rotina e os lucros de restaurantes, bares, boates e eventos.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 text-sm font-medium text-zinc-700">
              <a href="#comandas" className="hover:text-brand-500 transition-colors">
                Institucional
              </a>
              <a href="#depoimentos" className="hover:text-brand-500 transition-colors">
                Depoimentos
              </a>
              <a href="#parceiros" className="hover:text-brand-500 transition-colors">
                Parceiros
              </a>
              <button onClick={() => openQuoteModal("Geral")} className="text-left hover:text-brand-500 transition-colors">
                Contato
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-zinc-900 text-base">A solução definitiva para o seu negócio</h4>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <a href="#segmentos" onClick={() => setFilter("restaurante")} className="group p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-brand-500 hover:bg-brand-50/40 transition-all text-center flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm text-zinc-700 group-hover:text-brand-500 flex items-center justify-center transition-colors">
                  <Utensils className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-zinc-800 group-hover:text-brand-600">Para meu restaurante</span>
              </a>
              <a href="#segmentos" onClick={() => setFilter("boate")} className="group p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-brand-500 hover:bg-brand-50/40 transition-all text-center flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm text-zinc-700 group-hover:text-brand-500 flex items-center justify-center transition-colors">
                  <Wine className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-zinc-800 group-hover:text-brand-600">Para minha boate</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-zinc-900 text-base">Central de relacionamento</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://wa.me/5546991305454" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-zinc-700 hover:text-emerald-600 transition-colors font-medium">
                  <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <span>
                    Adicione no WhatsApp
                    <br />
                    <strong className="text-zinc-900">(46) 99130-5454</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:contato@bedinfoservices.com.br" className="flex items-center gap-3 text-zinc-700 hover:text-brand-600 transition-colors font-medium break-all">
                  <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-500 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span>contato@bedinfoservices.com.br</span>
                </a>
              </li>
            </ul>
          </div>          
        </div>
      </div>
      <div className="bg-zinc-100 border-t border-zinc-200/80 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-zinc-500">
          <p>© {new Date().getFullYear()} BeD Info Services. Todos os direitos reservados.</p>
          <p className="tracking-wider uppercase font-semibold text-zinc-400">E-MID.COM.BR</p>
        </div>
      </div>
    </footer>
  );
}
