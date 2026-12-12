import { Counter, Reveal } from "./motion";
import { StarIcon } from "./icons";

export function Testimonials() {
  return (
    <section className="bg-paper py-20 lg:py-28" aria-labelledby="proof-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="kicker text-ember">Quem contrata, recomenda</p>
          <h2 id="proof-title" className="display mt-4 text-[clamp(3rem,7vw,6rem)]">Obra<br />entregue,<br />cliente <span className="bg-ink px-3 text-safety">feliz.</span></h2>
          <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-3">
            <p className="stencil text-8xl leading-none text-ember"><Counter to={500} prefix="+" /></p>
            <div className="pb-2">
              <p className="flex gap-1 text-ember">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="size-6" />)}</p>
              <p className="mono mt-1 text-xs font-semibold uppercase tracking-wider">avaliações de clientes</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} x={30} y={0}>
          <figure className="relative rotate-1 border-2 border-ink bg-paper-2 shadow-[10px_10px_0_var(--color-ink)]">
            <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-safety">
              <span>Ordem de serviço · concluída</span><span>✓ ok</span>
            </div>
            <div className="p-7 sm:p-10">
              <blockquote className="text-2xl font-semibold leading-snug sm:text-[1.7rem]">
                “Serviço excelente do início ao fim. A equipe explicou qual caçamba eu precisava, entregou no prazo combinado e fez a retirada sem complicação. Atendimento rápido e muito profissional.”
              </blockquote>
              <figcaption className="mono mt-8 grid grid-cols-2 gap-4 border-t-2 border-dashed border-ink/50 pt-5 text-sm">
                <span><span className="block text-[11px] uppercase tracking-wider text-ink/55">Cliente</span><strong>Carlos M.</strong></span>
                <span><span className="block text-[11px] uppercase tracking-wider text-ink/55">Serviço</span><strong>Reforma residencial</strong></span>
              </figcaption>
            </div>
            <span aria-hidden className="reflector absolute -bottom-3 left-8 h-3 w-40 border-2 border-ink" />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
