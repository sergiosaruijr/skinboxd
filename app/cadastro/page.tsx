"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { opcoesPele } from "@/lib/data";

type Chave = keyof typeof opcoesPele;

const PASSOS: { chave: Chave; titulo: string; ajuda: string; varias: boolean; obrigatorio: boolean }[] = [
  { chave: "tipo", titulo: "Qual é o seu tipo de pele?", ajuda: "Aparece sempre junto das suas resenhas", varias: false, obrigatorio: true },
  { chave: "sensibilidade", titulo: "Sua pele é sensível?", ajuda: "Aparece sempre junto das suas resenhas", varias: false, obrigatorio: true },
  { chave: "subtom", titulo: "Você sabe seu subtom?", ajuda: "Ajuda em base, corretivo e batom", varias: false, obrigatorio: false },
  { chave: "preocupacoes", titulo: "O que você quer cuidar?", ajuda: "Pode escolher mais de uma", varias: true, obrigatorio: false },
  { chave: "ativos", titulo: "Está usando algum ativo?", ajuda: "Pode escolher mais de um, ou pular", varias: true, obrigatorio: false },
  { chave: "clima", titulo: "Como é o clima onde você mora?", ajuda: "Usamos só o clima, nunca sua localização", varias: false, obrigatorio: false },
];

// Ícone simples para cada tipo de pele nos cards grandes.
const ICONE_TIPO: Record<string, string> = {
  Oleosa: "bg-white/30 border-2 border-white",
  Mista: "bg-[linear-gradient(90deg,#ffffff70_50%,#ffffff20_50%)]",
  Seca: "border-2 border-dashed border-white/70",
  Normal: "bg-white/30",
};

const campo =
  "w-full rounded-xl border border-white/20 bg-white/[0.12] px-4 py-3 font-lexend-exa text-sm text-white outline-none placeholder:text-white/50 focus:border-white/50";

// Fundo comum: foto no topo, escurecendo até o cinza da marca.
function Fundo() {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[420px]">
        <Image src="/image/teste-bg8.png" alt="" fill priority sizes="100vw" className="object-cover object-[center_30%]" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[430px] bg-gradient-to-b from-black/25 via-[#2D2D2D]/0 to-[#2D2D2D]" />
    </>
  );
}

export default function CadastroPage() {
  const [etapa, setEtapa] = useState(-1); // -1 = conta; 0..5 = perfil de pele; 6 = resumo
  const [respostas, setRespostas] = useState<Partial<Record<Chave, string[]>>>({});
  const total = PASSOS.length;

  if (etapa === -1) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#2D2D2D] text-white">
        <Fundo />
        <div className="relative flex min-h-screen flex-col px-7 pb-10">
          <span className="pt-14 font-syne text-[26px] font-extrabold text-[#CC0003]">SKINBOXD</span>
          <div className="mt-auto">
            <h1 className="text-center font-syne text-[30px] font-bold">Criar conta</h1>
            <p className="pt-2 text-center font-lexend-exa text-[11px] text-white/65">Seu nome real nunca aparece. Escolha um apelido.</p>
            <form onSubmit={(e) => { e.preventDefault(); setEtapa(0); }} className="flex flex-col gap-3 pt-6">
              <input required placeholder="Apelido" className={campo} />
              <input required type="email" placeholder="E-mail" className={campo} />
              <input required type="password" placeholder="Senha" className={campo} />
              <label className="flex items-start gap-2 pt-1 font-lexend-exa text-[10px] text-white/75">
                <input required type="checkbox" className="mt-0.5 accent-[#CC0003]" />
                Aceito as diretrizes da comunidade: posso criticar qualquer produto, sem ofender pessoas.
              </label>
              <button className="mt-2 h-[58px] rounded-[20px] bg-white/90 font-lexend-exa text-xl font-bold text-[#2D2D2D] transition-transform active:scale-[0.98]">
                Continuar
              </button>
            </form>
            <p className="pt-5 text-center font-lexend-exa text-xs text-white/70">
              Já tem conta? <Link href="/" className="font-semibold text-[#A6E7F9]">Entrar</Link>
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (etapa >= total) {
    const tags = Object.values(respostas).flat();
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#2D2D2D] text-white">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-[#CC0003]/40 blur-2xl" />
        <div className="relative flex min-h-screen flex-col items-center px-7 pb-10 pt-28 text-center">
          <div className="size-28 rounded-full border-4 border-[#CC0003] bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
          <h1 className="pt-6 font-syne text-[30px] font-bold leading-tight">Seu perfil de pele<br />está pronto</h1>
          <p className="pt-2 font-lexend-exa text-[11px] text-white/65">É isso que aparece quando alguém toca na sua foto numa resenha.</p>
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {tags.map((t, i) => (
              <span key={t} className={`rounded-full px-4 py-1.5 font-lexend-exa text-xs font-medium ${i === 0 ? "bg-[#CC0003]" : i % 3 === 1 ? "bg-[#A85A5A]" : "bg-[#A6E7F9] text-[#2B7A90]"}`}>
                {t}
              </span>
            ))}
          </div>
          <Link href="/home" className="mt-auto flex h-[58px] w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] font-lexend-exa text-lg font-bold shadow-[0_10px_22px_#CC000355]">
            Começar a usar
          </Link>
          <button onClick={() => setEtapa(0)} className="pt-4 font-lexend-exa text-xs text-white/60">Revisar respostas</button>
        </div>
      </main>
    );
  }

  const passo = PASSOS[etapa];
  const escolhidas = respostas[passo.chave] ?? [];
  const progresso = ((etapa + 1) / total) * 100;
  const alternar = (op: string) =>
    setRespostas((r) => {
      const atual = r[passo.chave] ?? [];
      const nova = passo.varias ? (atual.includes(op) ? atual.filter((x) => x !== op) : [...atual, op]) : [op];
      return { ...r, [passo.chave]: nova };
    });
  const podeSeguir = !passo.obrigatorio || escolhidas.length > 0;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#2D2D2D] text-white">
      <Fundo />
      <div className="relative flex min-h-screen flex-col px-7 pb-10">
        <div className="flex items-center justify-between pt-14">
          <span className="font-syne text-[26px] font-extrabold text-[#CC0003]">SKINBOXD</span>
          {!passo.obrigatorio && (
            <button onClick={() => setEtapa(etapa + 1)} className="font-lexend-exa text-xs text-white/80">Pular</button>
          )}
        </div>

        {/* Anel de progresso */}
        <div className="flex justify-center pt-[150px]">
          <div className="flex size-24 items-center justify-center rounded-full" style={{ background: `conic-gradient(#CC0003 0 ${progresso}%, #ffffff2a ${progresso}% 100%)` }}>
            <div className="flex size-20 flex-col items-center justify-center rounded-full bg-[#2D2D2D]">
              <b className="font-lexend-exa text-[22px]">{etapa + 1}/{total}</b>
              <span className="font-lexend-exa text-[9px] text-white/70">etapas</span>
            </div>
          </div>
        </div>

        <h1 className="pt-5 text-center font-syne text-[30px] font-bold leading-tight">{passo.titulo}</h1>
        <p className="pt-2 text-center font-lexend-exa text-[11px] text-white/65">{passo.ajuda}</p>

        {passo.chave === "tipo" ? (
          <div className="grid grid-cols-2 gap-3 pt-7">
            {opcoesPele.tipo.map((op) => {
              const ativa = escolhidas.includes(op);
              return (
                <button
                  key={op}
                  onClick={() => alternar(op)}
                  aria-pressed={ativa}
                  className={`flex h-[104px] flex-col justify-between rounded-[22px] p-4 text-left transition-all active:scale-[0.97] ${
                    ativa ? "bg-gradient-to-br from-[#CC0003] to-[#A85A5A] shadow-[0_10px_24px_#CC000355]" : "border border-white/15 bg-white/[0.08]"
                  }`}
                >
                  <span className={`size-7 rounded-full ${ICONE_TIPO[op]}`} />
                  <b className="font-syne text-lg">{op}</b>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-2 pt-7">
            {opcoesPele[passo.chave].map((op) => {
              const ativa = escolhidas.includes(op);
              return (
                <button
                  key={op}
                  onClick={() => alternar(op)}
                  aria-pressed={ativa}
                  className={`rounded-full px-5 py-2.5 font-lexend-exa text-[13px] font-medium transition-all active:scale-95 ${
                    ativa ? "bg-gradient-to-r from-[#CC0003] to-[#A85A5A] shadow-[0_6px_16px_#CC000355]" : "border border-white/20 bg-white/[0.08]"
                  }`}
                >
                  {op}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto flex gap-3 pt-10">
          <button onClick={() => setEtapa(etapa - 1)} aria-label="Voltar" className="flex size-[58px] items-center justify-center rounded-[20px] bg-white/10 text-2xl">‹</button>
          <button
            disabled={!podeSeguir}
            onClick={() => setEtapa(etapa + 1)}
            className="h-[58px] flex-1 rounded-[20px] bg-white/90 font-lexend-exa text-xl font-bold text-[#2D2D2D] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            {etapa === total - 1 ? "Concluir" : "Próximo"}
          </button>
        </div>
      </div>
    </main>
  );
}
