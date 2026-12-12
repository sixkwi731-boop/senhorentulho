"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DEFAULT_WA, telLink, waLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function FloatingContact() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.aside initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} aria-label="Contato rápido" className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
          <a href={telLink} data-track="phone_float" aria-label="Ligar agora" className="grid size-12 place-items-center border-2 border-ink bg-safety shadow-[4px_4px_0_var(--color-ink)] sm:hidden"><PhoneIcon className="size-5" /></a>
          <a href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_float" aria-label="Falar no WhatsApp" className="display flex animate-pulse-ring items-center gap-3 border-2 border-ink bg-[#25d366] p-3.5 text-2xl sm:px-5">
            <WhatsAppIcon className="size-7 sm:size-6" /><span className="hidden sm:inline">WhatsApp</span>
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
