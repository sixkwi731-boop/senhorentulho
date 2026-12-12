"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FAQS } from "@/lib/site";
import { Reveal } from "./motion";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" className="on-dark bg-ink py-20 text-paper lg:py-28" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker text-safety">Dúvidas frequentes</p>
          <h2 id="faq-title" className="display mt-4 text-[clamp(3rem,6.5vw,5.5rem)]">Antes de<br />contratar,<br /><span className="text-safety">leia isto.</span></h2>
        </Reveal>

        <div className="border-t-2 border-paper/30">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.03} y={12} className="border-b-2 border-paper/30">
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6">
                    <span className="mono w-8 shrink-0 text-sm font-semibold text-safety">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`display flex-1 text-[1.65rem] leading-[0.95] transition-colors sm:text-3xl ${isOpen ? "text-safety" : "group-hover:text-safety"}`}>{f.q}</span>
                    <span className={`grid size-10 shrink-0 place-items-center border-2 transition ${isOpen ? "border-safety bg-safety text-ink" : "border-paper/50"}`} aria-hidden>
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="display text-3xl leading-none">+</motion.span>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <p className="pb-6 pl-12 pr-4 text-lg font-medium leading-snug text-paper/80 sm:pl-14 sm:pr-16">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
