"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SITE, DEFAULT_WA, waLink } from "@/lib/site";
import { CloseIcon, Logo, MenuIcon, WhatsAppIcon } from "./icons";

const LINKS = [
  { href: "#opcoes", label: "Caçambas e preços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`hidden overflow-hidden bg-ink text-safety transition-[height] duration-300 sm:block ${scrolled ? "h-0" : "h-8"}`}>
        <div className="container-x flex h-8 items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
          <span>{SITE.hours}</span>
          <span>Entrega e retirada inclusas · CTR · Nota fiscal</span>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-paper">
        <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-[4.5rem]"}`}>
          <a href="#top" className="flex items-center gap-3" aria-label={`${SITE.name} — início`} onClick={() => setOpen(false)}>
            <Logo className="size-11 border-2 border-ink" />
            <span className="display flex flex-col items-start gap-[3px] text-[1.55rem]">
              <span>Senhor</span>
              <span className="bg-ink px-1.5 pb-[2px] pt-[3px] text-[1.05rem] leading-none tracking-[0.18em] text-safety">Entulho</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 xl:flex" aria-label="Principal">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="mono group relative py-1 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left scale-x-0 bg-ember transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_header" className="btn btn-safety hidden !px-5 !py-3 !text-lg sm:inline-flex">
              <WhatsAppIcon className="size-4" /> Pedir orçamento
            </a>
            <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}
              className="grid size-12 place-items-center border-2 border-ink bg-safety shadow-[4px_4px_0_var(--color-ink)] xl:hidden">
              {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-4.5rem)] overflow-auto border-b-2 border-ink bg-paper xl:hidden" aria-label="Menu mobile">
            <ul className="container-x py-3">
              {LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="display flex items-center justify-between border-b-2 border-ink/15 py-4 text-3xl">
                    {l.label}<span className="mono text-sm text-ember">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="py-5">
                <a href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full"><WhatsAppIcon className="size-5" /> Falar no WhatsApp</a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
