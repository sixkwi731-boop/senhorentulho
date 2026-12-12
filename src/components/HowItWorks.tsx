"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./motion";
import { TruckIcon } from "./icons";

const steps = [
  { title: "Você chama", text: "Fale com a gente pelo WhatsApp: local da entrega, tipo de serviço e uma estimativa do volume de entulho." },
  { title: "Agendamos", text: "Confirmamos o tamanho ideal, combinamos o prazo, verificamos disponibilidade e marcamos o melhor horário." },
  { title: "Entregamos", text: "O caminhão leva a caçamba até o endereço e posiciona de forma prática e segura para facilitar a obra." },
  { title: "Retiramos", text: "Ao fim do prazo buscamos a caçamba e levamos os resíduos para a destinação correta, tudo legalizado." },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "93%"]);

  return (
    <section id="como-funciona" className="bg-paper-2 py-20 lg:py-28" aria-labelledby="how-title">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="kicker text-ember">Como funciona</p>
            <h2 id="how-title" className="display mt-4 text-[clamp(3rem,7vw,6rem)]">Chamou.<br />Chegou. <span className="text-ember">Saiu.</span></h2>
          </div>
          <p className="max-w-md text-lg font-medium text-ink/75">Em quatro passos você pede a caçamba, usa durante o prazo combinado e a nossa equipe faz a retirada com destinação adequada.</p>
        </Reveal>

        <div ref={ref} className="mt-14">
          {/* estrada com o caminhão que anda conforme você rola */}
          <div className="relative hidden h-12 md:block" aria-hidden>
            <div className="road absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 border-y-2 border-ink" />
            <motion.div style={{ left }} className="absolute top-0 grid h-12 w-14 place-items-center border-2 border-ink bg-safety text-ink shadow-[4px_4px_0_var(--color-ink)]"><TruckIcon className="size-7" /></motion.div>
          </div>

          <ol className="mt-0 grid border-l-2 border-t-2 border-ink md:mt-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} y={18} className="group flex flex-col border-b-2 border-r-2 border-ink bg-paper p-7 transition-colors hover:bg-ink hover:text-paper">
                <span className="stencil text-8xl leading-none text-ember">{i + 1}</span>
                <h3 className="display mt-5 text-4xl">{s.title}</h3>
                <p className="mt-3 text-[17px] font-medium leading-snug text-ink/75 group-hover:text-paper/80">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
