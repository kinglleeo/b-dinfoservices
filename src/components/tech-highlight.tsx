"use client";

import { ArrowRight, CreditCard, Cpu, ScanFace } from "lucide-react";
import { OrderSimulator } from "./order-simulator";
import { useSite } from "./site-context";

export function TechHighlight() {
  const { openQuoteModal } = useSite();

  return (
    <section id="comandas" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zinc-950 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-brand-500/25 rounded-full blur-[110px] pointer-events-none" />
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-6 space-y-6">              
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">
                Comandas eletrônicas com <span className="text-brand-500">cartão magnético</span> e{" "}
                <span className="text-brand-400">biometria</span>
              </h2>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                Elimine erros de anotação, extravios de papel e filas no fechamento. Experimente ao lado como o garçom
                lança itens na <strong>Mesa 03</strong> em segundos e dispara alertas automáticos.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2.5 text-brand-400 font-bold mb-1">
                    <CreditCard className="w-5 h-5" />
                    <span>Cartão Magnético</span>
                  </div>
                  <p className="text-xs text-zinc-400">Leitura instantânea nos terminais TouchScreen e caixas.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2.5 text-brand-400 font-bold mb-1">
                    <ScanFace className="w-5 h-5" />
                    <span>Biometria Digital</span>
                  </div>
                  <p className="text-xs text-zinc-400">Identificação segura sem risco de perda ou troca de comanda.</p>
                </div>
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <button onClick={() => openQuoteModal("Comandas Eletrônicas")} className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-7 py-4 rounded-2xl shadow-lg shadow-brand-500/25 transition-all flex items-center gap-2">
                  <span>Saiba mais sobre nós</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col items-center">
              <OrderSimulator />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}