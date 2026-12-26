"use client";

import { BottomNav } from "@/components/bottomNav";
import FooterSkinBoxd from "@/components/footer";
import { TopBar } from "@/components/topBar";
import { rotinaExemplo, semanaExemplo, sequenciaExemplo } from "@/lib/data";
import { useState } from "react";

const DIAS = ["S", "T", "Q", "Q", "S", "S", "D"];

export default function RotinaPage() {
  const [turno, setTurno] = useState<"manha" | "noite">("manha");
  const [feitos, setFeitos] = useState<Record<string, boolean>>({});
  const [checkin, setCheckin] = useState(false);

  const passos = rotinaExemplo[turno];
  const chave = (i: number) => `${turno}-${i}`;
  const qtdFeitos = passos.filter((_, i) => feitos[chave(i)]).length;
  const sequencia = sequenciaExemplo + (checkin ? 1 : 0);
  const anel = Math.min(100, (sequencia / 30) * 100);

  return (
    <main className="min-h-screen bg-[#F4EFEC] flex flex-col text-[#2D2D2D]">
      <TopBar />

      {/* Sequência: anel com dias seguidos e semana */}
      <section className="mx-5 mt-6 rounded-[28px] bg-[#2D2D2D] p-5 text-white shadow-[0_14px_30px_#2D2D2D40]">
        <div className="flex items-center gap-5">
          <div className="flex size-[104px] shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(#CC0003 0 ${anel}%, #ffffff22 ${anel}% 100%)` }}>
            <div className="flex size-[86px] flex-col items-center justify-center rounded-full bg-[#2D2D2D]">
              <b className="font-lexend-exa text-[30px] leading-none">{sequencia}</b>
              <span className="pt-1 font-lexend-exa text-[9px] text-white/70">dias seguidos</span>
            </div>
          </div>
          <div>
            <h1 className="font-syne text-[22px] font-bold leading-tight">Sua constância</h1>
            <p className="pt-1 font-lexend-exa text-[10px] text-white/65">1 dia de pausa por semana não quebra a sequência.</p>
          </div>
        </div>

        <div className="flex justify-between pt-5">
          {semanaExemplo.map((d, i) => {
            const hoje = d === "hoje";
            const feito = d === true || (hoje && checkin);
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className={`font-lexend-exa text-[10px] ${hoje ? "text-white" : "text-white/50"}`}>{DIAS[i]}</span>
                <span
                  className={`flex size-8 items-center justify-center rounded-full font-lexend-exa text-[11px] ${
                    feito ? "bg-[#CC0003]" : d === "pausa" ? "bg-[#A6E7F9] text-[#2B7A90]" : hoje ? "border-2 border-dashed border-[#CC0003]" : "bg-white/10"
                  }`}
                >
                  {feito ? "✓" : d === "pausa" ? "z" : ""}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Manhã / Noite */}
      <div className="mx-5 mt-6 flex rounded-full bg-white p-1 shadow-sm">
        {(["manha", "noite"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTurno(t)}
            className={`flex-1 rounded-full py-2.5 font-syne text-[15px] font-semibold transition-colors ${turno === t ? "bg-[#2D2D2D] text-white" : "text-[#2D2D2D]/60"}`}
          >
            {t === "manha" ? "Manhã" : "Noite"}
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between px-6 pt-5">
        <h2 className="font-syne text-lg font-bold">Passos de hoje</h2>
        <span className="font-lexend-exa text-[11px] text-black/50">{qtdFeitos}/{passos.length} feitos</span>
      </div>

      <ul className="flex flex-col gap-3 px-5 pt-3">
        {passos.map((p, i) => {
          const ok = feitos[chave(i)];
          return (
            <li key={chave(i)}>
              <button
                onClick={() => setFeitos((f) => ({ ...f, [chave(i)]: !f[chave(i)] }))}
                className={`flex w-full items-center gap-3 rounded-[20px] bg-white p-3 text-left transition-opacity ${ok ? "opacity-60" : ""}`}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] font-lexend-exa text-sm font-semibold" style={{ background: p.cor }}>
                  {i + 1}
                </span>
                <span className={`flex-1 font-lexend-exa text-[13px] ${ok ? "line-through" : ""}`}>{p.nome}</span>
                <span className={`flex size-7 items-center justify-center rounded-full border-2 text-sm ${ok ? "border-[#CC0003] bg-[#CC0003] text-white" : "border-black/20"}`}>
                  {ok ? "✓" : ""}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="px-5 pt-6">
        <button
          onClick={() => setCheckin(true)}
          disabled={checkin}
          className="h-[58px] w-full rounded-[20px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] font-lexend-exa text-lg font-bold text-white shadow-[0_10px_22px_#CC000355] transition-transform active:scale-[0.98] disabled:from-[#58C4E2] disabled:to-[#58C4E2] disabled:shadow-none"
        >
          {checkin ? "Check-in feito ✓" : "Fazer check-in de hoje"}
        </button>
        <p className="pt-2 text-center font-lexend-exa text-[10px] text-black/50">Foto opcional e só para o seu grupo.</p>
      </div>
      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
