"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/site";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "./icons";

type Result = { cep: string; city?: string; uf?: string; district?: string };

const mask = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

export function CepChecker() {
  const [cep, setCep] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) { setError("Digite um CEP válido com 8 números."); setResult(null); return; }
    setError(""); setLoading(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      const data = await res.json();
      if (data.erro) throw new Error("not-found");
      setResult({ cep: mask(digits), city: data.localidade, uf: data.uf, district: data.bairro });
    } catch {
      setResult({ cep: mask(digits) }); // se o serviço de CEP falhar, confirmamos pelo WhatsApp
    } finally { setLoading(false); }
  }

  const where = result?.city ? `${result.city}/${result.uf}` : `o CEP ${result?.cep ?? ""}`;
  const message = result
    ? `Olá! Gostaria de saber se vocês atendem o CEP ${result.cep}${result.city ? ` (${result.district ? result.district + ", " : ""}${result.city}/${result.uf})` : ""} e pedir um orçamento de caçamba.`
    : "";

  return (
    <div className="border-2 border-ink bg-paper-2 shadow-[6px_6px_0_var(--color-ink)]">
      <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-safety">
        <span>Atendemos a sua obra?</span><span className="text-paper/60">Etapa 01</span>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-end" noValidate>
        <div className="flex-1">
          <label htmlFor="cep" className="mono mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em]">CEP da obra</label>
          <input id="cep" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" value={cep} onChange={(e) => setCep(mask(e.target.value))}
            aria-invalid={!!error} aria-describedby="cep-msg"
            className="display h-14 w-full border-2 border-ink bg-paper px-4 text-3xl tracking-wider placeholder:text-ink/25 focus:bg-white focus:outline-none focus:ring-4 focus:ring-safety" />
        </div>
        <button type="submit" disabled={loading} className="btn btn-safety h-14 disabled:opacity-60">
          {loading ? "Verificando…" : "Verificar"} <ArrowIcon className="size-5" />
        </button>
      </form>
      <div id="cep-msg" aria-live="polite" className="px-4 pb-4">
        {error && <p className="mono text-sm font-semibold text-signal">{error}</p>}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-3 border-2 border-dashed border-ink bg-safety/30 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-[15px] font-semibold">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-ink text-safety"><CheckIcon className="size-3" /></span>
                <span>Vamos confirmar a disponibilidade para <strong>{where}</strong> pelo WhatsApp, rapidinho.</span>
              </p>
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_cep" className="btn btn-wa !py-3 !text-lg"><WhatsAppIcon className="size-4" /> Confirmar</a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
