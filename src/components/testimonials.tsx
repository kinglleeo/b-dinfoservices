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
            <figure key={item.name} className="overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm">
              <div
                role="img"
                aria-label={`Foto do local relacionado ao depoimento de ${item.name}`}
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(9, 9, 11, 0.02), rgba(9, 9, 11, 0.25)), url('/${item.locationImg}.png')`,
                }}
              />
              <figcaption className="relative -mt-7 flex items-center gap-3 px-6">
                <img
                  src={`/${item.avatarImg}.png`}
                  alt={`Foto de ${item.name}`}
                  className="h-14 w-14 rounded-full border-4 border-white object-cover shadow-md"
                />
                <div className="min-w-0">
                  <div className="flex gap-1 text-brand-500" aria-label="Nota: 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="font-bold text-sm text-zinc-900">{item.name}</p>
                </div>
              </figcaption>
              <blockquote className="px-7 pb-7 pt-4 text-sm leading-relaxed text-zinc-600">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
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
