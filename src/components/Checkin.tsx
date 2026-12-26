"use client";

import Link from "next/link";
import { useState } from "react";
import type { PassoRotina } from "@/lib/data";

// Sem banco ainda: o check-in fica só nesta sessão do navegador.
export function Checkin({ rotina }: { rotina: { manha: PassoRotina[]; noite: PassoRotina[] } }) {
  const [feito, setFeito] = useState({ manha: false, noite: false });
  const sequenciaBase = 6;
  const sequencia = sequenciaBase + (feito.manha || feito.noite ? 1 : 0);

  const bloco = (chave: "manha" | "noite", titulo: string) => (
    <div className="rounded-[15px] bg-card p-4 shadow-[0_4px_10px_#00000026]">
      <div className="flex items-center justify-between">
        <h2 className="font-lexend-exa text-[16px] font-medium text-black">{titulo}</h2>
        <button
          onClick={() => setFeito((f) => ({ ...f, [chave]: !f[chave] }))}
          aria-pressed={feito[chave]}
          className={`h-[34px] rounded-[10px] px-4 font-syne text-[14px] font-medium ${feito[chave] ? "bg-vermelho-escuro text-white" : "border border-vermelho-escuro text-vermelho-escuro"}`}
        >
          {feito[chave] ? "Feito ✓" : "Marcar como feito"}
        </button>
      </div>
      <ol className="mt-3 space-y-2">
        {rotina[chave].map((p, i) => (
          <li key={i} className="flex items-center gap-3 font-syne text-[14px] text-black/80">
            <span className="flex size-6 items-center justify-center rounded-full bg-white/70 font-lexend-exa text-[11px]">{i + 1}</span>
            {p.produtoId ? <Link href={`/p/${p.produtoId}`} className="underline decoration-black/30">{p.nome}</Link> : p.nome}
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <>
      <div className="mt-4 flex items-center gap-4 rounded-[20px] bg-[#cc000330] p-4">
        <span className="font-lexend-exa text-[40px] font-bold leading-none text-vermelho">{sequencia}</span>
        <div>
          <p className="font-lexend-exa text-[14px] font-medium text-black">dias seguidos</p>
          <p className="font-syne text-[12px] text-black/60">1 dia de pausa por semana não zera a sequência.</p>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        {bloco("manha", "Manhã")}
        {bloco("noite", "Noite")}
      </div>
      <button className="mt-4 w-full rounded-[10px] border border-black/20 py-2 font-syne text-[14px] text-black/60">+ Adicionar produto à rotina</button>
    </>
  );
}
