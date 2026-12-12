import { Reveal } from "./motion";

const items = [
  { title: "Descarte certo", text: "Coletamos e destinamos os resíduos corretamente, com comprovante, para sua obra ficar limpa e dentro da lei." },
  { title: "Preço sem susto", text: "Um valor para cada volume de entulho, com atendimento direto e nada de cobrança escondida no final." },
  { title: "Quem entende", text: "Equipe que indica o tamanho ideal da caçamba, o prazo e a melhor forma de organizar a retirada." },
  { title: "Do seu jeito", text: "Limpeza rápida, reforma, obra grande ou retirada programada. A locação se ajusta ao seu ritmo." },
];

export function Benefits() {
  return (
    <section className="bg-paper py-20 lg:py-28" aria-labelledby="benefits-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker text-ember">Por que Senhor Entulho</p>
          <h2 id="benefits-title" className="display mt-4 text-[clamp(3rem,6.5vw,5.5rem)]">Menos<br />dor de<br /><span className="bg-ink px-3 text-safety">cabeça.</span></h2>
          <p className="mt-6 max-w-sm text-lg font-medium text-ink/75">Prático, seguro e sustentável. Você cuida da obra, a gente cuida do entulho.</p>
        </Reveal>

        <div className="grid border-l-2 border-t-2 border-ink sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.07} y={16} className="group relative cursor-default border-b-2 border-r-2 border-ink bg-paper-2 p-7 transition-colors duration-200 hover:bg-safety sm:p-9">
              <span className="stencil text-7xl leading-none text-ink/15 transition-all duration-300 group-hover:translate-x-2 group-hover:text-ink">0{i + 1}</span>
              <h3 className="display mt-4 text-4xl">{it.title}</h3>
              <p className="mt-3 text-lg font-medium leading-snug text-ink/75 group-hover:text-ink">{it.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
