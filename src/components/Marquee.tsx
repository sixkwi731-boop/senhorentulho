const items = ["Entrega rápida", "Descarte responsável", "Comprovante CTR", "Nota fiscal", "Frota própria", "Retirada antecipada grátis", "Atendimento humanizado", "Sem taxas ocultas"];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-safety py-3" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="display flex items-center gap-8 text-3xl">
            {t}<span className="reflector h-3 w-10 border border-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
