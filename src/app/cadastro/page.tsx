"use client";

import Link from "next/link";
import { useState } from "react";
import { opcoesPele } from "@/lib/data";

type Chave = keyof typeof opcoesPele;

const passos: { chave: Chave; titulo: string; ajuda: string; varias: boolean; obrigatorio: boolean }[] = [
  { chave: "tipo", titulo: "Qual é o seu tipo de pele?", ajuda: "Aparece sempre junto das suas resenhas.", varias: false, obrigatorio: true },
  { chave: "sensibilidade", titulo: "Sua pele é sensível?", ajuda: "Aparece sempre junto das suas resenhas.", varias: false, obrigatorio: true },
  { chave: "subtom", titulo: "Você sabe seu subtom?", ajuda: "Ajuda em base, corretivo e batom.", varias: false, obrigatorio: false },
  { chave: "preocupacoes", titulo: "O que você quer cuidar?", ajuda: "Pode escolher mais de uma.", varias: true, obrigatorio: false },
  { chave: "ativos", titulo: "Está usando algum ativo?", ajuda: "Pode escolher mais de um, ou pular se não usa.", varias: true, obrigatorio: false },
  { chave: "clima", titulo: "Como é o clima onde você mora?", ajuda: "Usamos só o clima, nunca sua localização.", varias: false, obrigatorio: false },
];

export default function Cadastro() {
  const [etapa, setEtapa] = useState(-1); // -1 = conta, 0..n = perfil de pele
  const [respostas, setRespostas] = useState<Partial<Record<Chave, string[]>>>({});
  const total = passos.length;

  if (etapa === -1) {
    return (
      <main className="min-h-dvh bg-bg px-[27px] pt-[99px] text-white">
        <h1 className="font-syne text-[40px] font-extrabold text-vermelho">SKINBOXD</h1>
        <h2 className="mt-10 font-lexend-exa text-[26px] font-bold">Criar conta</h2>
        <p className="mt-2 font-syne text-[14px] text-white/70">Seu nome real nunca aparece. Escolha um apelido.</p>
        <form onSubmit={(e) => { e.preventDefault(); setEtapa(0); }} className="mt-6 space-y-4">
          <input required name="apelido" placeholder="Apelido" className="h-[46px] w-full rounded-[8px] bg-white/15 px-[22px] font-martel font-bold outline-none placeholder:text-white/50" />
          <input required type="email" name="email" placeholder="E-mail" className="h-[46px] w-full rounded-[8px] bg-white/15 px-[22px] font-martel font-bold outline-none placeholder:text-white/50" />
          <input required type="password" name="senha" placeholder="Senha" className="h-[46px] w-full rounded-[8px] bg-white/15 px-[22px] font-martel font-bold outline-none placeholder:text-white/50" />
          <label className="flex items-start gap-2 font-syne text-[12px] text-white/80">
            <input required type="checkbox" className="mt-1" />
            Li e aceito as diretrizes da comunidade: posso criticar qualquer produto, sem ofender pessoas.
          </label>
          <button className="mt-2 h-[57px] w-full rounded-[20px] bg-[#fbfeffcc] font-lexend-giga text-[24px] font-semibold text-[#303030]">Continuar</button>
        </form>
        <p className="mt-6 text-center font-lexend-exa text-[14px] font-bold">
          Já tem conta? <Link href="/entrar" className="text-acao">Entrar</Link>
        </p>
      </main>
    );
  }

  if (etapa >= total) {
    const tags = Object.values(respostas).flat();
    return (
      <main className="min-h-dvh px-5 pt-[99px]">
        <h1 className="font-syne text-[28px] font-semibold text-bg">Seu perfil de pele</h1>
        <p className="mt-2 font-syne text-[14px] text-black/60">É isso que aparece quando alguém clica na sua foto numa resenha.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((t) => <span key={t} className="rounded-[20px] bg-tag px-3 py-1.5 font-lexend-exa text-[12px] font-medium text-white">{t}</span>)}
        </div>
        <Link href="/" className="mt-10 flex h-[46px] items-center justify-center rounded-[10px] bg-vermelho-escuro font-syne text-[16px] font-medium text-white">
          Começar a usar
        </Link>
        <button onClick={() => setEtapa(0)} className="mt-3 w-full font-syne text-[14px] text-black/60">Revisar respostas</button>
      </main>
    );
  }

  const p = passos[etapa];
  const escolhidas = respostas[p.chave] ?? [];
  const alternar = (op: string) =>
    setRespostas((r) => {
      const atual = r[p.chave] ?? [];
      const nova = p.varias ? (atual.includes(op) ? atual.filter((x) => x !== op) : [...atual, op]) : [op];
      return { ...r, [p.chave]: nova };
    });
  const podeSeguir = !p.obrigatorio || escolhidas.length > 0;

  return (
    <main className="flex min-h-dvh flex-col px-5 pt-[70px] pb-10">
      <div className="flex gap-1" aria-label={`Etapa ${etapa + 1} de ${total}`}>
        {passos.map((_, i) => <span key={i} className={`h-1 flex-1 rounded ${i <= etapa ? "bg-vermelho" : "bg-black/15"}`} />)}
      </div>
      <p className="mt-6 font-lexend-exa text-[12px] font-medium text-black/50">Perfil de pele · {etapa + 1} de {total}</p>
      <h1 className="mt-2 font-syne text-[28px] font-semibold leading-tight text-bg">{p.titulo}</h1>
      <p className="mt-2 font-syne text-[14px] text-black/60">{p.ajuda}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {opcoesPele[p.chave].map((op) => {
          const ativa = escolhidas.includes(op);
          return (
            <button key={op} onClick={() => alternar(op)} aria-pressed={ativa}
              className={`rounded-[20px] border px-4 py-2 font-lexend-exa text-[13px] font-medium ${ativa ? "border-tag bg-tag text-white" : "border-tag/60 text-tag"}`}>
              {op}
            </button>
          );
        })}
      </div>
      <div className="mt-auto flex items-center justify-between pt-10">
        <button onClick={() => setEtapa(etapa - 1)} className="font-syne text-[15px] text-black/60">Voltar</button>
        <div className="flex items-center gap-4">
          {!p.obrigatorio && <button onClick={() => setEtapa(etapa + 1)} className="font-syne text-[15px] text-black/60">Pular</button>}
          <button disabled={!podeSeguir} onClick={() => setEtapa(etapa + 1)}
            className="h-[46px] rounded-[10px] bg-vermelho-escuro px-8 font-syne text-[16px] font-medium text-white disabled:opacity-40">
            Próximo
          </button>
        </div>
      </div>
    </main>
  );
}
