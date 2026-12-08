"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { OrderSimulator } from "./order-simulator";
import { useSite } from "./site-context";

const productSlides = [
  {
    title: "App do garçom",
    description:
      "Lance pedidos direto na mesa pelo aplicativo e acompanhe o envio para a cozinha ou o bar.",
    quoteLabel: "App do Garçom",
    highlights: ["Pedidos lançados direto na mesa.", "Envio dos pedidos para cozinha ou bar."],
  },
  {
    title: "PDV de vendas",
    description:
      "Organize o atendimento no caixa e acompanhe os itens e o total da venda em uma única tela.",
    quoteLabel: "PDV de Vendas",
    highlights: ["Registro das vendas no caixa.", "Resumo do atendimento em uma tela."],
  },
  {
    title: "Tela touch de vendas",
    description:
      "Use uma interface touch para acessar os produtos e agilizar o lançamento das vendas.",
    quoteLabel: "Tela Touch de Vendas",
    highlights: ["Acesso visual aos produtos.", "Lançamento de vendas por toque."],
  },
];

function SalesPreview({ touchscreen }: { touchscreen: boolean }) {
  const items = touchscreen
    ? ["Bebidas", "Pratos", "Lanches", "Outros"]
    : ["Item 01", "Item 02", "Item 03"];

  return (
    <div className="w-full max-w-md rounded-[2rem] border-4 border-zinc-800 bg-zinc-900 p-2 shadow-2xl">
      <div className="overflow-hidden rounded-2xl bg-zinc-100 text-zinc-900">
        <div className="flex items-center justify-between bg-brand-500 px-4 py-3 text-white">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-orange-100">
              BeD InfoServices
            </span>
            <span className="font-display font-bold">
              {touchscreen ? "Vendas Touch" : "PDV de Vendas"}
            </span>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            Venda ativa
          </span>
        </div>
        <div className="space-y-3 p-3 sm:p-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-3">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
              {touchscreen ? "Toque para escolher" : "Venda em andamento"}
            </p>
            {touchscreen ? (
              <div className="grid grid-cols-2 gap-2">
                {items.map((item) => (
                  <div
                    key={item}
                    className="flex min-h-16 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-center text-sm font-bold text-zinc-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {items.map((item) => (
                  <div key={item} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-zinc-700">{item}</span>
                    <span className="text-zinc-400">R$ 0,00</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 rounded-xl bg-zinc-900 p-3 text-white">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Total da venda
              </span>
              <span className="font-display text-xl font-extrabold">R$ 0,00</span>
            </div>
            <span className="rounded-lg bg-brand-500 px-3 py-2 text-xs font-bold">
              Finalizar venda
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TechHighlight() {
  const { openQuoteModal } = useSite();
  const [activePage, setActivePage] = useState(0);
  const slide = productSlides[activePage];

  return (
    <section
      id="comandas"
      className="relative flex min-h-svh items-center overflow-hidden bg-zinc-950 text-white"
    >
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-brand-500/25 blur-[110px]" />
      <div className="mx-auto grid min-h-svh w-full max-w-7xl content-center items-center gap-8 p-5 pt-24 sm:p-7 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:p-10 lg:pt-28">
        <div className="grid min-h-[58rem] content-center items-center gap-8 lg:col-span-12 lg:min-h-[34rem] lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-400">
              Soluções de atendimento
            </span>
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
              {slide.title}
            </h2>
            <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
              {slide.description}
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              {slide.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-zinc-200"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => openQuoteModal(slide.quoteLabel)}
              className="flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-brand-500/25 transition-colors hover:bg-brand-600"
            >
              <span>Saiba mais</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col items-center lg:col-span-6">
            {activePage === 0 ? (
              <OrderSimulator />
            ) : (
              <SalesPreview touchscreen={activePage === 2} />
            )}
          </div>
        </div>
        <div
          className="flex items-center justify-center gap-4 pt-1 lg:col-span-12"
          role="group"
          aria-label="Páginas de produtos"
        >
          <span className="text-xs font-bold tracking-widest text-zinc-400">
            {String(activePage + 1).padStart(2, "0")} / {productSlides.length}
          </span>
          <div className="flex items-center gap-2">
            {productSlides.map((page, index) => (
              <button
                key={page.title}
                type="button"
                aria-label={`Página ${index + 1}: ${page.title}`}
                aria-pressed={activePage === index}
                onClick={() => setActivePage(index)}
                className="rounded-full p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    activePage === index
                      ? "w-10 bg-amber-400"
                      : "w-4 bg-white/25 hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
