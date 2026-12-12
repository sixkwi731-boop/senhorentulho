"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef } from "react";

/** Revela o conteúdo ao entrar na tela. */
export function Reveal({
  children, delay = 0, y = 22, x = 0, className, as = "div", ...rest
}: { delay?: number; y?: number; x?: number; as?: "div" | "li" | "article" | "section" } & HTMLMotionProps<"div">) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Número que conta de 0 até o valor ao aparecer. */
export function Counter({ to, prefix = "", suffix = "", decimals = 0, className }: {
  to: number; prefix?: string; suffix?: string; decimals?: number; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => prefix + v.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { value.set(to); return; }
    const c = animate(value, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [inView, to, reduce, value]);

  return <motion.span ref={ref} className={className}>{text}</motion.span>;
}
