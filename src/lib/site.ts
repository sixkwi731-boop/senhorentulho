/**
 * Dados do negócio — ÚNICO lugar para editar telefone, WhatsApp, cidade etc.
 * Itens marcados com "TODO" são provisórios e precisam ser confirmados com o cliente.
 */
export const SITE = {
  name: "Senhor Entulho",
  tagline: "Locação de caçambas",
  // Prioridade: NEXT_PUBLIC_SITE_URL > domínio de produção da Vercel (automático) > domínio final
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://entulhosemobra.com"),
  region: "todo o Brasil",
  // TODO: números reais, somente dígitos com DDI+DDD (ex.: 5511999998888)
  whatsapp: "5571996422695",
  phone: "5571996422695",
  phoneDisplay: "(71) 99642-2695",
  hours: "Seg a Sáb • 7h às 18h",
  googleAdsId: "AW-18251661026",
} as const;

export const PRICE_NOTE = "Valores já incluem entrega, retirada e destinação correta.";

export type Dumpster = {
  m3: number;
  price: number;
  capacityKg: number;
  dims: string; // C x L x A aproximados
  best: string;
  popular?: boolean;
};

export const DUMPSTERS: Dumpster[] = [
  { m3: 3, price: 167.91, capacityKg: 3000, dims: "2,20 × 1,40 × 1,00 m", best: "Pequenas reformas e limpezas rápidas." },
  { m3: 4, price: 247.91, capacityKg: 4000, dims: "2,80 × 1,60 × 1,00 m", best: "Reformas residenciais médias e descartes gerais." },
  { m3: 5, price: 327.91, capacityKg: 5000, dims: "3,20 × 1,70 × 1,10 m", best: "Obras e reformas completas de alto fluxo.", popular: true },
  { m3: 7, price: 447.91, capacityKg: 7000, dims: "3,60 × 1,80 × 1,25 m", best: "Grandes reformas e canteiros de construção." },
  { m3: 10, price: 699.91, capacityKg: 10000, dims: "4,20 × 1,90 × 1,50 m", best: "Obras de grande porte e descarte de alto volume." },
];

export const INCLUDED = [
  "Permanência de até 7 dias",
  "Retirada antecipada gratuita",
  "Entrega e retirada inclusas",
  "Destinação correta",
  "Comprovante / CTR",
  "Nota fiscal",
  "Suporte profissional",
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const telLink = `tel:+${SITE.phone}`;
export const DEFAULT_WA = "Olá! Vim pelo site do Senhor Entulho e gostaria de um orçamento de caçamba.";

export const FAQS = [
  { q: "O que posso colocar na caçamba?", a: "Entulho de obra e reforma: tijolos, concreto, argamassa, cerâmica, areia, madeira, gesso e restos de demolição, além de móveis e materiais de limpeza de terreno. Não é permitido lixo orgânico, resíduos químicos ou perigosos. Em caso de dúvida, nossa equipe orienta pelo WhatsApp." },
  { q: "Por quanto tempo a caçamba fica comigo?", a: "A locação inclui permanência de até 7 dias. Se você terminar antes, a retirada antecipada é gratuita. Precisa de mais prazo? É só combinar com a equipe." },
  { q: "O valor já inclui entrega e retirada?", a: "Sim. Os valores já incluem toda a operação logística: entrega, retirada e destinação correta, sem cobranças ocultas." },
  { q: "Como escolho o tamanho ideal?", a: "Use o seletor na seção de preços ou nos conte o tipo de serviço e o volume estimado pelo WhatsApp. Indicamos o tamanho certo antes da entrega, para você não pagar a mais nem faltar espaço." },
  { q: "Vocês emitem comprovante e nota fiscal?", a: "Sim. A locação inclui comprovante de destinação (CTR) e nota fiscal, garantindo o descarte legalizado do seu entulho." },
  { q: "Preciso de autorização para deixar a caçamba na rua?", a: "Muitas cidades têm regras para caçambas em via pública, como sinalização e local de posicionamento. Nossa equipe orienta sobre o procedimento ideal para o seu endereço." },
  { q: "Vocês atendem a minha região?", a: "Digite seu CEP no topo da página e confirmamos a disponibilidade rapidinho pelo WhatsApp." },
];
