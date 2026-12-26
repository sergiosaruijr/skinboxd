"use client";

import { BottomNav } from "@/components/bottomNav";
import { Camera } from "@/components/camera";
import FooterSkinBoxd from "@/components/footer";
import { TopBar } from "@/components/topBar";
import { rotinaExemplo, semanaExemplo, sequenciaExemplo } from "@/lib/data";
import { avisar } from "@/lib/local";
import { useState } from "react";

const DIAS = ["S", "T", "Q", "Q", "S", "S", "D"];
type Turno = "manha" | "noite";
type Checkin = { foto?: string; hora: string };

// Anel do dia: manhã preenche metade, noite completa. Desenhado em SVG para animar.
function Anel({ manha, noite, tamanho, fino = false, children }: { manha: boolean; noite: boolean; tamanho: number; fino?: boolean; children?: React.ReactNode }) {
  const traco = fino ? 4 : 9;
  const r = tamanho / 2 - traco;
  const c = 2 * Math.PI * r;
  const metade = c / 2;
  return (
    <div className="relative shrink-0" style={{ width: tamanho, height: tamanho }}>
      <svg width={tamanho} height={tamanho} className="-rotate-90">
        <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="#ffffff22" strokeWidth={traco} />
        {/* metade da manhã (direita) */}
        <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="#FFB4A2" strokeWidth={traco} strokeLinecap="round"
          strokeDasharray={`${metade - (fino ? 2 : 4)} ${c}`} opacity={manha ? 1 : 0} className="transition-opacity duration-700" />
        {/* metade da noite (esquerda) */}
        <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="#CC0003" strokeWidth={traco} strokeLinecap="round"
          strokeDasharray={`${metade - (fino ? 2 : 4)} ${c}`} opacity={noite ? 1 : 0} strokeDashoffset={-metade} className="transition-opacity duration-700" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export default function RotinaPage() {
  const [turno, setTurno] = useState<Turno>("manha");
  const [feitos, setFeitos] = useState<Record<string, boolean>>({});
  const [checkins, setCheckins] = useState<Partial<Record<Turno, Checkin>>>({});
  const [camera, setCamera] = useState(false);

  const passos = rotinaExemplo[turno];
  const chave = (i: number) => `${turno}-${i}`;
  const qtdFeitos = passos.filter((_, i) => feitos[chave(i)]).length;
  const diaCompleto = !!checkins.manha && !!checkins.noite;
  const sequencia = sequenciaExemplo + (diaCompleto ? 1 : 0);
  const nomeTurno = turno === "manha" ? "manhã" : "noite";

  function registrar(foto?: string) {
    const agora = { foto, hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) };
    const novos = { ...checkins, [turno]: agora };
    setCheckins(novos);
    setCamera(false);
    setFeitos((f) => ({ ...f, ...Object.fromEntries(passos.map((_, i) => [chave(i), true])) }));
    if (novos.manha && novos.noite) avisar("Dia completo!", `${sequenciaExemplo + 1} dias seguidos. Continue assim!`);
    else avisar(`Check-in da ${nomeTurno} feito`, turno === "manha" ? "Metade do dia concluída. À noite tem mais!" : "Falta só o check-in da manhã.");
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#F4EFEC] text-[#2D2D2D]">
      <TopBar />

      {/* Hoje + semana */}
      <section className="mx-5 mt-4 rounded-[28px] bg-[#2D2D2D] p-5 text-white shadow-[0_14px_30px_#2D2D2D40]">
        <div className="flex items-center gap-5">
          <Anel manha={!!checkins.manha} noite={!!checkins.noite} tamanho={108}>
            <b className="font-lexend-exa text-[30px] leading-none">{sequencia}</b>
            <span className="pt-1 font-lexend-exa text-[9px] text-white/70">dias seguidos</span>
          </Anel>
          <div>
            <h1 className="font-syne text-[22px] font-bold leading-tight">Sua constância</h1>
            <div className="flex flex-col gap-1 pt-2 font-lexend-exa text-[10px]">
              <span className={checkins.manha ? "text-[#FFB4A2]" : "text-white/50"}>● Manhã {checkins.manha ? `· ${checkins.manha.hora}` : ""}</span>
              <span className={checkins.noite ? "text-[#FF6B6E]" : "text-white/50"}>● Noite {checkins.noite ? `· ${checkins.noite.hora}` : ""}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-5">
          {semanaExemplo.map((d, i) => {
            const hoje = d === "hoje";
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className={`font-lexend-exa text-[10px] ${hoje ? "text-white" : "text-white/50"}`}>{DIAS[i]}</span>
                {hoje ? (
                  <Anel manha={!!checkins.manha} noite={!!checkins.noite} tamanho={34} fino>
                    <span className="font-lexend-exa text-[11px]">{diaCompleto ? "✓" : ""}</span>
                  </Anel>
                ) : (
                  <span className={`flex size-[34px] items-center justify-center rounded-full font-lexend-exa text-[11px] ${d === true ? "bg-[#CC0003]" : d === "pausa" ? "bg-[#A6E7F9] text-[#1F6577]" : "bg-white/10"}`}>
                    {d === true ? "✓" : d === "pausa" ? "z" : ""}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <p className="pt-4 text-center font-lexend-exa text-[10px] text-white/50">1 dia de pausa por semana não quebra a sequência.</p>
      </section>

      {/* Manhã / Noite */}
      <div className="mx-5 mt-6 flex rounded-full bg-white p-1 shadow-sm">
        {(["manha", "noite"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTurno(t)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 font-syne text-[15px] font-semibold transition-colors ${turno === t ? "bg-[#2D2D2D] text-white" : "text-[#2D2D2D]/60"}`}
          >
            {t === "manha" ? "Manhã" : "Noite"}
            {checkins[t] && <span className="text-[#CC0003]">✓</span>}
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between px-6 pt-5">
        <h2 className="font-syne text-lg font-bold">Passos da {nomeTurno}</h2>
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
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] font-lexend-exa text-sm font-semibold" style={{ background: p.cor }}>{i + 1}</span>
                <span className={`flex-1 font-lexend-exa text-[13px] ${ok ? "line-through" : ""}`}>{p.nome}</span>
                <span className={`flex size-7 items-center justify-center rounded-full border-2 text-sm ${ok ? "border-[#CC0003] bg-[#CC0003] text-white" : "border-black/20"}`}>{ok ? "✓" : ""}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="px-5 pt-6">
        {checkins[turno] ? (
          <div className="flex items-center gap-3 rounded-[20px] bg-white p-3">
            {checkins[turno]!.foto ? (
              // eslint-disable-next-line @next/next/no-img-element -- foto local recém-tirada
              <img src={checkins[turno]!.foto} alt="Foto do check-in" className="size-14 rounded-[14px] object-cover" />
            ) : (
              <span className="flex size-14 items-center justify-center rounded-[14px] bg-[#F4EFEC] text-xl">✓</span>
            )}
            <div>
              <b className="font-syne text-sm">Check-in da {nomeTurno} feito</b>
              <p className="font-lexend-exa text-[10px] text-black/50">
                às {checkins[turno]!.hora} · {checkins[turno]!.foto ? "conta no ranking do grupo" : "sem foto, só para você"}
              </p>
            </div>
          </div>
        ) : (
          <>
            <button
              onClick={() => setCamera(true)}
              className="h-[58px] w-full rounded-[20px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] font-lexend-exa text-lg font-bold text-white shadow-[0_10px_22px_#CC000355] transition-transform active:scale-[0.98]"
            >
              Check-in da {nomeTurno} 📸
            </button>
            <p className="pt-2 text-center font-lexend-exa text-[10px] text-black/50">Foto tirada na hora, só para o seu grupo.</p>
          </>
        )}
      </div>

      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
      {camera && <Camera titulo={`Check-in da ${nomeTurno}`} onFoto={registrar} onSemFoto={() => registrar()} onFechar={() => setCamera(false)} />}
    </main>
  );
}
