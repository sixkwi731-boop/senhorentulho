import { DEFAULT_WA, SITE, telLink, waLink } from "@/lib/site";
import { Reveal } from "./motion";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const perks = [
  { t: "Entrega rápida", d: "Compromisso com o prazo combinado." },
  { t: "Segurança", d: "Caçambas adequadas e equipe qualificada." },
  { t: "Sustentável", d: "Descarte correto, sem agredir o ambiente." },
  { t: "Sem surpresas", d: "Preço justo e informação clara." },
];

export function FinalCta() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ember pt-20 lg:pt-28" aria-labelledby="cta-title">
      <div className="hazard absolute inset-x-0 top-0 h-3" aria-hidden />
      <div className="container-x">
        <Reveal>
          <p className="kicker">Contato</p>
          <h2 id="cta-title" className="display mt-4 text-[clamp(3.4rem,11vw,10rem)]">Precisa de caçamba<br /><span className="mt-3 inline-block bg-ink px-3 pb-1 text-safety">agora?</span></h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-xl font-semibold leading-snug">Fale com a nossa equipe e receba um orçamento rápido, sem compromisso. Informe o tipo de entulho, o endereço e o prazo desejado.</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_cta" className="btn btn-wa !px-8 !py-5 !text-2xl"><WhatsAppIcon className="size-6" /> WhatsApp</a>
            <a href={telLink} data-track="phone_cta" className="btn btn-ink !px-8 !py-5 !text-2xl"><PhoneIcon className="size-5" /> {SITE.phoneDisplay}</a>
          </div>
        </Reveal>
        <p className="mono mt-5 text-xs font-semibold uppercase tracking-[0.16em]">Resposta rápida · {SITE.hours}</p>

        <div className="mt-16 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06} y={12} className="border-b-2 border-ink py-6 sm:border-b-0 sm:border-r-2 sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <p className="mono text-[11px] font-semibold uppercase tracking-[0.16em]">0{i + 1}</p>
              <h3 className="display mt-2 text-3xl">{p.t}</h3>
              <p className="mt-1 text-base font-medium">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="reflector mt-0 h-4 border-t-2 border-ink" aria-hidden />
    </section>
  );
}
