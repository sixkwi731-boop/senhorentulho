import Image from "next/image";
import { Counter, Reveal } from "./motion";

const specs = [
  { k: "Frota", v: "Própria", d: "Caminhões poliguindaste revisados." },
  { k: "Equipe", v: "Treinada", d: "Atendimento especializado e humano." },
  { k: "Agenda", v: "Rápida", d: "Agilidade no agendamento e na entrega." },
  { k: "Descarte", v: "Legalizado", d: "Destinação correta e consciente." },
];

export function Structure() {
  return (
    <section id="estrutura" className="relative overflow-hidden border-y-2 border-ink bg-safety py-20 lg:py-28" aria-labelledby="structure-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        {/* crachá pendurado */}
        <Reveal y={-30} className="mx-auto w-full max-w-[22rem]">
          <div className="mx-auto h-16 w-8 border-x-2 border-ink bg-ink" aria-hidden />
          <div className="animate-swing origin-top">
            <div className="relative border-2 border-ink bg-paper shadow-[10px_10px_0_var(--color-ink)]">
              <span aria-hidden className="absolute left-1/2 top-3 h-3 w-16 -translate-x-1/2 border-2 border-ink bg-safety" />
              <div className="mt-10 border-y-2 border-ink bg-ember px-6 pt-4">
                <Image src="/images/operador.webp" alt="Colaborador do Senhor Entulho uniformizado, sorrindo" width={800} height={1104} sizes="352px" className="mx-auto h-72 w-auto object-contain object-bottom" />
              </div>
              <div className="p-5">
                <p className="display text-4xl">Nossa equipe</p>
                <dl className="mono mt-3 space-y-1 text-xs font-semibold uppercase tracking-wider">
                  <div className="flex justify-between"><dt className="text-ink/55">Função</dt><dd>Operador</dd></div>
                  <div className="flex justify-between"><dt className="text-ink/55">Status</dt><dd className="flex items-center gap-2"><span className="size-2 animate-pulse bg-ember" />Em serviço</dd></div>
                </dl>
                <div className="barcode mt-4 h-7" aria-hidden />
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="kicker">Nossa estrutura</p>
            <h2 id="structure-title" className="display mt-4 text-[clamp(3rem,7vw,6rem)]">Caminhão<br />próprio. Gente<br />treinada.</h2>
            <p className="mt-5 max-w-xl text-xl font-medium leading-snug">Frota própria, equipamentos revisados e uma equipe preparada para garantir excelência em cada entrega.</p>
          </Reveal>

          <dl className="mt-8 border-2 border-ink bg-paper">
            {specs.map((s, i) => (
              <Reveal key={s.k} delay={i * 0.06} y={12} className="group grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b-2 border-ink p-4 transition-colors last:border-b-0 hover:bg-ink hover:text-paper sm:grid-cols-[8rem_12rem_1fr]">
                <dt className="mono text-xs font-semibold uppercase tracking-[0.14em] text-ink/55 group-hover:text-safety">{s.k}</dt>
                <dd className="display text-3xl">{s.v}</dd>
                <dd className="col-span-2 text-base font-medium sm:col-span-1 sm:text-lg">{s.d}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[{ to: 100, s: "%", l: "Satisfação" }, { to: 500, p: "+", l: "Avaliações" }, { to: 7, s: " dias", l: "Locação inclusa" }].map((n) => (
              <div key={n.l} className="border-l-4 border-ink pl-4">
                <p className="stencil text-4xl leading-none sm:text-6xl"><Counter to={n.to} prefix={n.p} suffix={n.s} /></p>
                <p className="mono mt-2 text-[11px] font-semibold uppercase tracking-wider">{n.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
