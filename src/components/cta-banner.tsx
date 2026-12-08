"use client";

import { ArrowUpRight, ChefHat } from "lucide-react";
import { useSite } from "./site-context";

export function CtaBanner() {
  const { openQuoteModal } = useSite();

  return (
    <section className="relative bg-zinc-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900 to-brand-950/80" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-brand-500/10 skew-x-12 origin-top-right pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 lg:gap-8">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-600 p-1 shadow-2xl shadow-brand-500/30 shrink-0">
              <div className="w-full h-full bg-zinc-950 rounded-[1.35rem] flex items-center justify-center">
                <ChefHat className="w-12 h-12 text-brand-500" />
              </div>
            </div>
            <div>
              <span className="text-brand-400 font-bold text-xs uppercase tracking-widest block mb-2">
                Pronto para evoluir sua gestão?
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                Leve a BeD para <span className="text-brand-500">seu negócio</span>
              </h2>
              <p className="text-zinc-300 mt-2 text-base sm:text-lg max-w-xl">
                Fale com nossa equipe comercial e descubra o plano ideal para seu restaurante, bar ou casa noturna.
              </p>
            </div>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <button onClick={() => openQuoteModal("Geral")} className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white font-display font-bold text-lg px-9 py-5 rounded-2xl shadow-2xl shadow-brand-500/35 hover:scale-105 transition-all flex items-center justify-center gap-3">
              <span>Solicitar orçamento</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
