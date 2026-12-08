"use client";

import { ArrowDownRight } from "lucide-react";
import type { Segment } from "@/data/features";
import { useSite } from "./site-context";

type SegmentCard = {
  id: Segment;
  title: string;
  tag: string;
  description: string;
  quoteLabel: string;
  icon: React.ReactNode;
  dark: boolean;
};

const cards: SegmentCard[] = [
  {
    id: "restaurante",
    title: "Para meu restaurante",
    tag: "Gastronomia & Bares",
    description:
      "Agilidade total no salão com pedidos via Smartphone, Terminal TouchScreen intuitivo, comandas eletrônicas e controle financeiro completo em tempo real.",
    quoteLabel: "Restaurante",
    dark: false,
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 17h20" />
        <path d="M4 17a8 8 0 0 1 16 0" />
        <path d="M12 6v3" />
        <circle cx="12" cy="5" r="1" />
        <path d="M5 20h14" />
      </svg>
    ),
  },
  {
    id: "boate",
    title: "Para minha boate",
    tag: "Casas Noturnas & Eventos",
    description:
      "Portaria diferenciada com biometria, integração com catracas, controle de menores de 18 anos, vendas pré ou pós-pagas e monitoramento de público ao vivo.",
    quoteLabel: "Boate / Eventos",
    dark: true,
    icon: (
      <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 22h8" />
        <path d="M7 10h10" />
        <path d="M12 15v7" />
        <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" />
      </svg>
    ),
  },
];

export function Segments() {
  const { setFilter, openQuoteModal } = useSite();

  return (
    <section id="segmentos" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-600 font-bold text-xs uppercase tracking-wider mb-3">
            Segmentos Atendidos
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
            A solução definitiva para o seu negócio
          </h2>
          <p className="text-zinc-600 mt-4 text-base sm:text-lg">
            Escolha o perfil do seu estabelecimento e descubra como a BeD Info Services otimiza cada etapa do seu
            atendimento.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card) => (
            <div
              key={card.id}
              id={`card-seg-${card.id}`}
              onClick={() => setFilter(card.id)}
              className={`group relative cursor-pointer rounded-3xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                card.dark
                  ? "bg-zinc-900 text-white border-zinc-800 hover:border-brand-500 shadow-xl"
                  : "bg-zinc-50 text-zinc-900 border-zinc-200/80 hover:border-brand-500 shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-brand-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform ${card.dark ? "shadow-brand-500/30" : "" }`}>
                  {card.icon}
                </div>
                <span className={card.dark ? "px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-brand-400 border border-white/10" : "px-3 py-1 rounded-full text-xs font-semibold bg-zinc-200/70 text-zinc-700 group-hover:bg-brand-500 group-hover:text-white transition-colors" }>
                  {card.tag}
                </span>
              </div>
              <h3 className={`font-display font-bold text-2xl mb-3 transition-colors group-hover:text-brand-${card.dark ? "400" : "600"} ${ card.dark ? "text-white" : "text-zinc-900" }`}>
                {card.title}
              </h3>
              <p className={`leading-relaxed mb-6 ${card.dark ? "text-zinc-300" : "text-zinc-600"}`}>
                {card.description}
              </p>
              <div className={`flex items-center justify-between pt-4 border-t ${card.dark ? "border-white/10" : "border-zinc-200/80"}`}>
                <span className={`text-sm font-bold flex items-center gap-1.5 ${card.dark ? "text-brand-400" : "text-brand-600"}`}>
                  Ver recursos para {card.id === "restaurante" ? "Restaurantes" : "Boates"}
                  <ArrowDownRight className="w-4 h-4" />
                </span>
                <button onClick={(event) => {event.stopPropagation(); openQuoteModal(card.quoteLabel);}} className={`text-xs font-bold uppercase tracking-wider underline ${card.dark ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900" }`}>
                  Orçamento
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}