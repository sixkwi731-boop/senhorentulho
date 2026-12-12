import { SITE, telLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink pb-24 pt-14 text-paper sm:pb-10">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <p className="max-w-sm text-base font-medium leading-snug text-paper/70">Locação de caçambas para obras, reformas e limpezas. Atendemos {SITE.region} com agilidade, segurança e descarte responsável.</p>
        <nav aria-label="Rodapé">
          <p className="kicker text-safety">Navegação</p>
          <ul className="mt-4 space-y-2 font-medium text-paper/80">
            {[["#opcoes", "Caçambas e preços"], ["#como-funciona", "Como funciona"], ["#estrutura", "Estrutura"], ["#duvidas", "Dúvidas"], ["#contato", "Contato"]].map(([h, l]) => (
              <li key={h}><a href={h} className="transition hover:text-safety">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="kicker text-safety">Contato</p>
          <ul className="mt-4 space-y-2 font-medium text-paper/80">
            <li><a href={telLink} className="transition hover:text-safety">{SITE.phoneDisplay}</a></li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <p className="display mt-12 select-none whitespace-nowrap text-center text-[clamp(3rem,14vw,14rem)] leading-[0.8] text-paper/[0.07]" aria-hidden>Senhor Entulho</p>
      <div className="container-x mt-6 border-t-2 border-paper/20 pt-5 font-mono text-xs text-paper/50">© {new Date().getFullYear()} {SITE.name} — Locação de caçambas. Todos os direitos reservados.</div>
    </footer>
  );
}
