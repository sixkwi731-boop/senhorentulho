"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { DUMPSTERS, INCLUDED, PRICE_NOTE, SITE, brl, waLink } from "@/lib/site";
import { Reveal } from "./motion";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const NEEDS = [
  { label: "Limpeza rápida", hint: "Quintal, garagem, móveis", m3: 3 },
  { label: "Reforma pequena", hint: "Banheiro, cozinha, piso", m3: 4 },
  { label: "Reforma completa", hint: "Casa ou apartamento", m3: 5 },
  { label: "Obra grande", hint: "Construção, ampliação", m3: 7 },
  { label: "Alto volume", hint: "Demolição, canteiros", m3: 10 },
];

export function Pricing() {
  const [need, setNeed] = useState<number | null>(null);
  const [selected, setSelected] = useState(5);
  const d = DUMPSTERS.find((x) => x.m3 === selected)!;
  const [c, l, a] = d.dims.replace(" m", "").split(" × ");
  const recommended = need !== null ? NEEDS[need].m3 : null;
  const choose = (i: number) => { setNeed(i); setSelected(NEEDS[i].m3); };
  const message = `Olá! Tenho interesse na caçamba de ${d.m3} m³ (${brl(d.price)}). Pode me ajudar com disponibilidade e prazo?`;

  return (
    <section id="opcoes" className="on-dark relative bg-ink py-20 text-paper lg:py-28" aria-labelledby="pricing-title">
      <div className="hazard absolute inset-x-0 top-0 h-3" aria-hidden />
      <div className="container-x">
        <Reveal className="max-w-4xl">
          <p className="kicker text-safety">Caçambas e preços</p>
          <h2 id="pricing-title" className="display mt-4 text-[clamp(3rem,7vw,6rem)]">Qual caçamba cabe<br />na <span className="text-safety">sua obra?</span></h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <p className="mono text-xs font-semibold uppercase tracking-[0.16em] text-paper/70">O que você vai fazer?</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {NEEDS.map((n, i) => (
              <button key={n.label} type="button" onClick={() => choose(i)} aria-pressed={need === i}
                className={`flex items-start gap-3 border-2 p-4 text-left transition ${need === i ? "border-safety bg-safety text-ink" : "border-paper/30 hover:border-paper"}`}>
                <span className={`mt-1 grid size-5 shrink-0 place-items-center border-2 ${need === i ? "border-ink bg-ink text-safety" : "border-paper/60"}`}>{need === i && <span className="size-2 bg-safety" />}</span>
                <span><span className="display block text-2xl leading-none">{n.label}</span><span className={`mt-1 block text-sm font-medium ${need === i ? "text-ink/70" : "text-paper/60"}`}>{n.hint}</span></span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal x={-24} y={0}>
            <div role="tablist" aria-label="Tamanhos de caçamba" className="flex flex-wrap gap-3">
              {DUMPSTERS.map((x) => {
                const active = x.m3 === selected;
                return (
                  <button key={x.m3} role="tab" aria-selected={active} onClick={() => setSelected(x.m3)}
                    className={`relative flex h-16 min-w-16 flex-col items-center justify-center border-2 px-3 transition ${active ? "-translate-x-0.5 -translate-y-0.5 border-ink bg-safety text-ink shadow-[5px_5px_0_var(--color-ink)]" : "border-paper/40 hover:border-safety hover:text-safety"}`}>
                    <span className="stencil text-3xl leading-none">{x.m3}</span>
                    <span className="mono text-[10px] font-semibold">m³</span>
                    {x.popular && <span className="mono absolute -right-2 -top-3 bg-ember px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink">+ pedida</span>}
                  </button>
                );
              })}
            </div>

            <div className="blueprint relative mt-6 border-2 border-ink p-6 pb-14 pr-14 text-ink shadow-[8px_8px_0_var(--color-safety)] sm:p-8 sm:pb-16 sm:pr-16">
              <span className="mono absolute left-3 top-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/60">Vista · {d.m3} m³ · largura {l} m</span>
              {recommended === d.m3 && (
                <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -6 }} className="display absolute right-3 top-3 z-10 border-2 border-signal px-3 py-1 text-xl text-signal">Indicada pra você</motion.span>
              )}
              <AnimatePresence mode="wait">
                <motion.div key={d.m3} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.25 }} className="pt-4">
                  <Image src="/images/cacamba.webp" alt={`Caçamba de ${d.m3} metros cúbicos`} width={1000} height={587} sizes="(min-width: 1024px) 480px, 90vw" className="w-full drop-shadow-[0_8px_0_rgba(20,19,15,.15)]" />
                </motion.div>
              </AnimatePresence>

              {/* cota horizontal: comprimento */}
              <div className="absolute inset-x-6 bottom-4 flex items-center gap-2 sm:left-8 sm:right-16" aria-hidden>
                <span className="h-4 w-0.5 bg-ink" />
                <motion.span key={`c${d.m3}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5 }} style={{ originX: 0 }} className="h-0.5 flex-1 bg-ink" />
                <span className="mono bg-paper px-2 text-xs font-bold">C {c} m</span>
                <span className="h-0.5 w-6 bg-ink" />
                <span className="h-4 w-0.5 bg-ink" />
              </div>
              {/* cota vertical: altura */}
              <div className="absolute bottom-14 right-4 top-12 flex flex-col items-center gap-2" aria-hidden>
                <span className="h-0.5 w-4 bg-ink" />
                <motion.span key={`a${d.m3}`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.5 }} style={{ originY: 0 }} className="w-0.5 flex-1 bg-ink" />
                <span className="mono whitespace-nowrap bg-paper py-1 text-xs font-bold [writing-mode:vertical-rl]">A {a} m</span>
                <span className="w-0.5 h-4 bg-ink" />
                <span className="h-0.5 w-4 bg-ink" />
              </div>
            </div>
            <p className="mono mt-3 text-[11px] uppercase tracking-wider text-paper/50">Imagem ilustrativa. Medidas aproximadas.</p>
          </Reveal>

          <Reveal x={24} y={0}>
            <div className="relative border-2 border-ink bg-paper text-ink shadow-[8px_8px_0_var(--color-safety)]">
              <AnimatePresence mode="wait">
                <motion.div key={d.m3} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                  <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-safety">
                    <span>Orçamento · {SITE.name}</span><span>Nº {String(d.m3).padStart(2, "0")}</span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60">{d.popular ? "Tamanho padrão" : "Tamanho"}</p>
                        <p className="stencil text-8xl leading-none">{d.m3}<span className="ml-1 text-4xl text-ember">m³</span></p>
                      </div>
                      <p className="display relative -rotate-3 border-[3px] border-signal px-3 py-1 text-xl text-signal">Tudo incluso</p>
                    </div>

                    <p className="mt-5 text-xl font-semibold leading-snug">{d.best}</p>

                    <dl className="mono mt-6 space-y-2 text-sm">
                      {[["Capacidade", `${d.capacityKg.toLocaleString("pt-BR")} kg`], ["Dimensões C×L×A", `${d.dims}`], ["Permanência", "até 7 dias"]].map(([k, v]) => (
                        <div key={k} className="flex flex-wrap items-baseline gap-x-2"><dt className="font-semibold uppercase">{k}</dt><span className="min-w-4 flex-1 border-b-2 border-dotted border-ink/40" /><dd className="font-bold">{v}</dd></div>
                      ))}
                    </dl>

                    <ul className="mono mt-6 grid gap-1.5 text-[13px] font-medium sm:grid-cols-2">
                      {INCLUDED.map((it) => (<li key={it} className="flex gap-2"><span className="font-bold text-ink">[✓]</span>{it}</li>))}
                    </ul>

                    <div className="mt-7 flex items-end justify-between gap-3 border-t-2 border-dashed border-ink/50 pt-5">
                      <span className="mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60">Total</span>
                      <span className="display text-[clamp(3.2rem,8vw,5rem)] leading-none">{brl(d.price)}</span>
                    </div>
                    <p className="mono mt-2 text-[11px] text-ink/60">{PRICE_NOTE}</p>

                    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-track={`whatsapp_pricing_${d.m3}m3`} className="btn btn-wa mt-6 w-full !py-4 !text-2xl">
                      <WhatsAppIcon className="size-5" /> Contratar {d.m3} m³ <ArrowIcon className="size-5" />
                    </a>
                  </div>
                  <div className="barcode h-8 border-t-2 border-ink opacity-90" aria-hidden />
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <p className="text-lg font-medium text-paper/80">Na dúvida? <a className="font-bold text-safety underline decoration-[3px] underline-offset-4" href={waLink("Olá! Preciso de ajuda para escolher o tamanho da caçamba.")} target="_blank" rel="noopener noreferrer">Chame no WhatsApp</a> e a gente indica o tamanho certo antes da entrega.</p>
        </Reveal>
      </div>
    </section>
  );
}
