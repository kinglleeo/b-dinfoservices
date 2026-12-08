"use client";

import { useState } from "react";
import { ChevronLeft, MessageSquareCheck, Send } from "lucide-react";

const initialMenu = [
  { id: 1, name: "Isca de Peixe", price: 48 },
  { id: 2, name: "Fritas", price: 29 },
  { id: 3, name: "Chopp 2,5L", price: 42 },
  { id: 4, name: "Chopp 1,5L", price: 26 },
];

const formatBRL = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")}`;

export function OrderSimulator() {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const totalItems = Object.values(quantities).reduce((acc, qty) => acc + qty, 0);
  const total = initialMenu.reduce((acc, item) => acc + item.price * (quantities[item.id] ?? 0), 0);

  const addItem = (id: number) => {
    const item = initialMenu.find((i) => i.id === id);
    if (!item) return;
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setFeedback(`SMS enviado: +1 ${item.name} lançado na Mesa 03.`);
  };

  const reset = () => {
    setQuantities({});
    setFeedback(null);
  };

  const confirm = () => {
    setFeedback(
      totalItems === 0
        ? "Clique no botão + ao lado de um item primeiro!"
        : `Pedido (${totalItems} itens) impresso na cozinha/bar com sucesso!`,
    );
  };

  return (
    <div className="w-full max-w-sm bg-zinc-900 rounded-[2.5rem] p-3.5 border-4 border-zinc-800 shadow-2xl">
      <div className="bg-white rounded-[2rem] overflow-hidden text-zinc-900">
        <div className="bg-brand-500 text-white px-5 py-4 flex items-center justify-between">
          <button onClick={reset} title="Resetar simulação" className="p-1.5 hover:bg-white/20 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <span className="font-display font-bold text-lg block leading-none">Mesa 03</span>
            <span className="text-[11px] text-orange-100">Clique no + para testar</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white text-brand-600 font-display font-extrabold text-xs flex items-center justify-center shadow">
            R$
          </div>
        </div>
        <div className="divide-y divide-zinc-200">
          {initialMenu.map((item) => {
            const qty = quantities[item.id] ?? 0;
            return (
              <div key={item.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-orange-50/60 transition-colors">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-zinc-800">{item.name}</span>
                    {qty > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-700 text-xs font-bold">{qty}x</span>
                    )}
                  </div>
                  <span className="text-xs text-zinc-400">{formatBRL(item.price)}</span>
                </div>
                <button onClick={() => addItem(item.id)} aria-label={`Adicionar ${item.name}`} className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold transition-all active:scale-90 ${ qty > 0 ? "border-brand-500 bg-brand-500 text-white" : "border-zinc-300 text-zinc-500 hover:border-brand-500 hover:text-brand-500"}`}>
                  +
                </button>
              </div>
            );
          })}
        </div>
        <div className="bg-zinc-50 p-4 border-t border-zinc-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Total parcial da Mesa 03:</span>
            <span className="font-display font-extrabold text-xl text-zinc-900">{formatBRL(total)}</span>
          </div>
          {feedback && (
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
              <MessageSquareCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={reset} className="px-3 py-2.5 rounded-xl border border-zinc-300 text-zinc-600 hover:bg-zinc-100 text-xs font-semibold transition-colors">
              Limpar
            </button>
            <button onClick={confirm} className="flex-1 bg-zinc-900 hover:bg-brand-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2">
              <Send className="w-3.5 h-3.5" />
              <span>Enviar para Cozinha / Bar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}