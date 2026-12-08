"use client";

import { CheckCircle2 } from "lucide-react";
import { features } from "@/data/features";
import { useSite, type FeatureFilter } from "./site-context";

const tabs: { value: FeatureFilter; label: string }[] = [
  { value: "all", label: `Todos (${features.length})` },
  { value: "restaurante", label: "Restaurantes" },
  { value: "boate", label: "Boates & Eventos" },
];

export function Features() {
  const { filter, setFilter } = useSite();

  const visible = features.filter((feature) => filter === "all" || feature.categories.includes(filter));

  return (
    <section id="funcionalidades" className="py-20 lg:py-28 bg-zinc-50 border-t border-zinc-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 font-bold text-xs uppercase tracking-wider mb-3">
              Módulos & Recursos
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-tight">
              Sistemas personalizados vão transformar a rotina e os lucros do seu negócio
            </h2>
          </div>
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-200/80 self-start lg:self-auto">
            {tabs.map((tab) => {
              const active = filter === tab.value;
              return (
                <button key={tab.value} onClick={() => setFilter(tab.value)} className={`px-4 py-2 rounded-xl text-sm transition-all ${ active ? "bg-white text-zinc-900 font-bold shadow-sm" : "text-zinc-600 font-semibold hover:text-zinc-900" }`}>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <div
          role="region"
          aria-label="Quadros de funcionalidades"
          tabIndex={0}
          className="feature-carousel flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500 lg:gap-8"
        >
          {visible.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title + feature.accent} className="w-full shrink-0 snap-start rounded-3xl border border-zinc-200/90 bg-white p-8 shadow-sm transition-all duration-300 hover:border-brand-300 hover:shadow-xl group sm:w-[calc(50%_-_0.75rem)] lg:w-[calc(33.333333%_-_1.333333rem)] flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-zinc-900 mb-5">
                    {feature.title} <span className="text-brand-500">{feature.accent}</span>
                  </h3>
                  <ul className="space-y-3.5 text-zinc-600 text-sm sm:text-base">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {feature.note && (
                    <div className="mt-6 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-xs text-zinc-500 leading-relaxed">
                      {feature.note}
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-400">
                  <span>{feature.footerLeft}</span>
                  <span className="text-brand-500">{feature.footerRight}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
