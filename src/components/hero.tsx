"use client";

import { ChevronLeft, ChevronRight, MessageSquare, SmartphoneNfc, TrendingUp } from "lucide-react";
import { useSite } from "./site-context";

const demoItems = [
  { name: "Isca de Peixe", detail: "Porção inteira • R$ 48,00" },
  { name: "Fritas", detail: "Com cheddar e bacon • R$ 29,00" },
  { name: "Chopp 2,5L", detail: "Torre Pilsen • R$ 42,00" },
  { name: "Chopp 1,5L", detail: "Jarra gelada • R$ 26,00" },
];

export function Hero() {
  const { openQuoteModal } = useSite();

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 hero-bg text-white overflow-hidden">
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
              <span className="text-xs sm:text-sm font-medium text-zinc-200">
                Automação completa para Restaurantes, Bares e Boates
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] tracking-tight text-white">
              Torne seu restaurante mais{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500">eficiente</span>{" "}
              e{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-amber-300">produtivo</span>{" "}
              de qualquer lugar do mundo.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
              Sistemas personalizados vão transformar a rotina e os lucros do seu negócio. Controle total da portaria ao
              fechamento de caixa em tempo real.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a href="#funcionalidades" className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 transition-all flex items-center justify-center gap-3 text-base group">
                <span>Conheço o Sistema</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button onClick={() => openQuoteModal("Geral")} className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-8 py-4 rounded-2xl backdrop-blur-md transition-all flex items-center justify-center gap-3 text-base">
                <MessageSquare className="w-5 h-5 text-brand-400" />
                <span>Venha Conversar Conosco</span>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-brand-400">Biometria</p>
                <p className="text-xs sm:text-sm text-zinc-400">& Cartão magnético</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm animate-float">
              <div className="hidden sm:flex items-center gap-3 bg-zinc-900/90 border border-white/15 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl absolute -top-6 -left-10 z-20">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Vendas em tempo real</p>
                  <p className="text-sm font-bold text-white">+38% Agilidade no salão</p>
                </div>
              </div>
              <div className="bg-zinc-950 rounded-[2.5rem] p-3 border-[6px] border-zinc-800 shadow-2xl shadow-black/80">
                <div className="bg-zinc-100 rounded-[2rem] overflow-hidden text-zinc-900">
                  <div className="bg-brand-500 text-white px-5 pt-6 pb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ChevronLeft className="w-5 h-5" />
                      <span className="font-display font-bold text-lg">Mesa 03</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                      R$
                    </div>
                  </div>
                  <div className="divide-y divide-zinc-200 bg-white">
                    {demoItems.map((item) => (
                      <div key={item.name} className="px-5 py-3.5 flex items-center justify-between hover:bg-orange-50/50 transition-colors">
                        <div>
                          <p className="font-semibold text-sm text-zinc-800">{item.name}</p>
                          <p className="text-xs text-zinc-400">{item.detail}</p>
                        </div>
                        <span className="w-7 h-7 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-500 text-sm">
                          +
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase font-bold text-zinc-400 block">Comanda Eletrônica</span>
                      <span className="font-display font-bold text-zinc-900">Biometria Ativa</span>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-brand-500 text-white text-xs font-bold">Lançar Pedido</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
