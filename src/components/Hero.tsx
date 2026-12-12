"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { DEFAULT_WA, SITE, telLink, waLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const lines = [
  { t: "Caçamba", c: "" },
  { t: "na porta.", c: "" },
  { t: "Obra sem", c: "text-ember" },
  { t: "parar.", c: "text-ember" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-32 sm:pt-44">
      <div className="container-x grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="pb-10 lg:pb-16">
          <motion.p initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="kicker text-ink">
            Atendemos {SITE.region}
          </motion.p>

          <h1 className="mt-5">
            <span className="mono block text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 sm:text-sm">Locação de caçambas para obra, reforma e limpeza</span>
            <span className="display mt-3 block text-[clamp(3.6rem,9.5vw,6.9rem)]">
              {lines.map((l, i) => (
                <span key={l.t} className="block overflow-hidden pb-[0.04em]">
                  <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.2, 0.7, 0.2, 1] }} className={`block ${l.c}`}>{l.t}</motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="mt-6 max-w-lg text-xl font-medium leading-snug text-ink/80">
            A gente entrega, retira e dá o destino certo ao entulho. Prazo combinado, preço sem surpresa e atendimento direto.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.75 }} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_hero" className="btn btn-wa"><WhatsAppIcon className="size-5" /> Falar no WhatsApp</a>
            <a href="#opcoes" className="btn btn-paper">Ver preços</a>
            <a href={telLink} data-track="phone_hero" className="mono flex items-center gap-2 text-sm font-bold underline decoration-ember decoration-[3px] underline-offset-4"><PhoneIcon className="size-4" /> {SITE.phoneDisplay}</a>
          </motion.div>
        </div>

        <div className="relative -mb-3 pb-0 lg:pb-0">
          <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }} style={{ originY: 1 }}
            aria-hidden className="absolute inset-x-0 bottom-3 top-[12%] -rotate-2 border-2 border-ink bg-safety shadow-[10px_10px_0_var(--color-ink)]">
            <div className="hazard absolute inset-x-0 top-0 h-4 border-b-2 border-ink" />
            <span className="stencil absolute bottom-4 left-5 text-[clamp(2.5rem,7vw,5.5rem)] leading-none text-ink/15">5 M³</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 140 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.5 }} className="relative z-10 scale-[1.06] lg:-ml-4 lg:scale-[1.06]">
            <Image src="/images/caminhao.webp" alt="Caminhão poliguindaste do Senhor Entulho carregando uma caçamba laranja" width={1400} height={1002} priority sizes="(min-width: 1024px) 640px, 100vw" className="w-full" />
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -7 }} transition={{ type: "spring", delay: 1.1 }}
            className="absolute right-0 top-2 z-20 border-2 border-ink bg-ink px-4 py-3 text-safety shadow-[5px_5px_0_var(--color-ember)] sm:right-4">
            <span className="mono block text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/70">a partir de</span>
            <span className="display block text-4xl leading-none">R$ 167,91</span>
          </motion.div>
        </div>
      </div>

      <div className="road relative z-0 h-14 border-t-2 border-ink" aria-hidden />
    </section>
  );
}
