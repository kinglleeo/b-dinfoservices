"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Sparkles, Send, X } from "lucide-react";
import { useSite } from "./site-context";

const segmentOptions = [
  { value: "Restaurante", label: "Para meu restaurante" },
  { value: "Boate / Eventos", label: "Para minha boate / eventos" },
  { value: "Comandas Eletrônicas", label: "Comandas e Biometria" },
  { value: "Geral", label: "Outro estabelecimento" },
];

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-zinc-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-sm";

export function QuoteModal() {
  const { quoteOpen, quoteSegment, closeQuoteModal } = useSite();

  if (!quoteOpen) return null;

  const initialSegment = segmentOptions.some((option) => option.value === quoteSegment) ? quoteSegment : "Geral";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/75 backdrop-blur-sm" onClick={(event) => { if (event.target === event.currentTarget) closeQuoteModal(); }}>
      <QuoteForm initialSegment={initialSegment} onClose={closeQuoteModal} />
    </div>
  );
}

function QuoteForm({ initialSegment, onClose }: { initialSegment: string; onClose: () => void }) {
  const [segment, setSegment] = useState(initialSegment);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-zinc-200 relative">
      <button onClick={onClose} aria-label="Fechar janela" className="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors">
        <X className="w-5 h-5" />
      </button>
      {submitted ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h4 className="font-display font-bold text-xl text-zinc-900">Solicitação enviada com sucesso!</h4>
          <p className="text-sm text-zinc-600">
            Nossa equipe comercial recebeu seus dados e entrará em contato em breve. Se preferir, chame agora no WhatsApp{" "}
            <strong>(46) 99130-5454</strong>.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/5546991305454" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors">
              Abrir WhatsApp
            </a>
            <button onClick={onClose} className="px-5 py-2.5 rounded-xl bg-zinc-100 text-zinc-700 font-semibold text-sm hover:bg-zinc-200 transition-colors">
              Fechar
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-brand-500 text-white flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-xl text-zinc-900">Solicitar orçamento</h3>
              <p className="text-xs text-zinc-500">Resposta rápida da equipe BeD Info Services</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">Seu Nome</label>
              <input type="text" required placeholder="Ex: João Silva" className={inputClass} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  WhatsApp / Telefone
                </label>
                <input type="tel" required placeholder="(46) 99999-9999" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">Segmento</label>
                <select value={segment} onChange={(event) => setSegment(event.target.value)} className={`${inputClass} bg-white`}>
                  {segmentOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Nome do Estabelecimento & Mensagem
              </label>
              <textarea rows={3} placeholder="Conte brevemente sobre sua operação (número de mesas, catracas, etc.)" className={inputClass}/>
            </div>
            <button type="submit" className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2">
              <span>Enviar Solicitação</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
