import { CepChecker } from "./CepChecker";
import { Reveal } from "./motion";

export function CepStrip() {
  return (
    <section className="border-b-2 border-ink bg-paper-2 py-10 lg:py-14" aria-label="Verificar atendimento por CEP">
      <div className="container-x grid items-center gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <Reveal>
          <p className="kicker text-ember">Antes de tudo</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)]">A gente chega<br />na sua obra?</h2>
          <p className="mt-3 max-w-md text-lg font-medium text-ink/75">Digite o CEP e confirmamos a disponibilidade rapidinho pelo WhatsApp.</p>
        </Reveal>
        <Reveal delay={0.1}><CepChecker /></Reveal>
      </div>
    </section>
  );
}
