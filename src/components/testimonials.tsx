import { Fingerprint, Printer, ShieldCheck, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

const partners = [
  { label: "Integração Catracas", icon: ShieldCheck },
  { label: "Leitores Biométricos", icon: Fingerprint },
  { label: "Impressoras Térmicas", icon: Printer }
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-zinc-50 border-t border-zinc-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 font-bold text-xs uppercase tracking-wider mb-3">
            Depoimentos & Parceiros
          </span>
          <h2 className="font-display font-extrabold text-3xl text-zinc-900">Quem usa a BeD recomenda</h2>
          <p className="text-zinc-600 mt-2">
            Restaurantes, choperias e casas noturnas que elevaram o padrão de atendimento e controle financeiro.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <figure key={item.name} className="bg-white p-7 rounded-3xl border border-zinc-200/80 shadow-sm">
              <figcaption className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center text-sm ${ item.variant === "dark" ? "bg-zinc-900 text-white" : "bg-brand-100 text-brand-700" }`}>
                  <img src={`/${item.img}.png`} alt={item.name} className="w-10 h-10 rounded-full"/>
                </div>
                <div>
                  <p className="font-bold text-sm text-zinc-900">{item.name}</p>                  
                  <div className="flex text-brand-500 gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </figcaption>
              <blockquote className="text-zinc-600 text-sm leading-relaxed">&ldquo;{item.quote}&rdquo;</blockquote>              
            </figure>
          ))}
        </div>
        <div id="parceiros" className="mt-14 pt-10 border-t border-zinc-200/80 flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-zinc-400 font-display font-bold text-sm uppercase tracking-widest">
          {partners.map(({ label, icon: Icon }) => (
            <span key={label} className="flex items-center gap-2">
              <Icon className="w-5 h-5 text-brand-500" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
