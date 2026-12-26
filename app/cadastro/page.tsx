"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GRUPOS_TAG, opcoesPele, perfilDasRespostas, respostasDoPerfil, tagsAgrupadas, usuarioAtual } from "@/lib/data";
import { avisar, lerPerfilSalvo, salvarPerfil } from "@/lib/local";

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
  const [etapa, setEtapa] = useState(0); // 0..5 = perfil de pele; 6 = resumo (a conta é criada no painel da tela de entrada)
  const [respostas, setRespostas] = useState<Partial<Record<Chave, string[]>>>({});
  const [editando, setEditando] = useState(false);
  const router = useRouter();
  const total = PASSOS.length;

  // Ao editar (vindo do perfil), já começa com o que estava escolhido.
  useEffect(() => {
    const editar = new URLSearchParams(location.search).has("editar");
    if (!editar) return;
    const atual = lerPerfilSalvo() ?? usuarioAtual.pele;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- precisa do navegador (URL e dados salvos)
    setEditando(true);
    setRespostas(respostasDoPerfil(atual));
  }, []);

  function concluir() {
    const perfil = perfilDasRespostas(respostas);
    salvarPerfil(perfil);
    if (editando) {
      avisar("Perfil atualizado", "Suas tags novas já aparecem nas resenhas.");
      router.push(`/perfil/${usuarioAtual.id}`);
    } else {
      setEtapa(total);
    }
  }

  if (etapa >= total) {
    const grupos = tagsAgrupadas(perfilDasRespostas(respostas));
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#2D2D2D] text-white">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-[#CC0003]/40 blur-2xl" />
        <div className="relative flex min-h-screen flex-col items-center px-7 pb-8 pt-12 text-center">
          <div className="size-16 rounded-full border-4 border-[#CC0003] bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
          <h1 className="pt-3 font-syne text-2xl font-bold leading-tight">Seu perfil de pele está pronto</h1>
          <p className="pt-2 font-lexend-exa text-[11px] text-white/65">É isso que aparece quando alguém toca na sua foto numa resenha.</p>
          <dl className="mt-5 flex w-full flex-col gap-2.5 rounded-[22px] bg-white/[0.07] p-4 text-left">
            {grupos.map((g) => (
              <div key={g.grupo} className="flex flex-col gap-1.5">
                <dt className="font-lexend-exa text-[10px] uppercase tracking-widest text-white/50">{GRUPOS_TAG[g.grupo].rotulo}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {g.itens.map((t) => (
                    <span key={t} className={`rounded-full px-3 py-1 font-lexend-exa text-[11px] font-medium ${GRUPOS_TAG[g.grupo].classe}`}>{t}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <Link href="/home" className="mt-6 flex h-[56px] w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] font-lexend-exa text-lg font-bold shadow-[0_10px_22px_#CC000355]">
            Começar a usar
          </Link>
          <button onClick={() => setEtapa(0)} className="mt-3 h-11 w-full rounded-[18px] border border-white/20 font-lexend-exa text-sm text-white/80">Revisar respostas</button>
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
            <button onClick={() => (etapa === total - 1 ? concluir() : setEtapa(etapa + 1))} className="font-lexend-exa text-xs text-white/80">Pular</button>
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
                    ativa ? `${GRUPOS_TAG[passo.chave].classe} shadow-[0_6px_16px_#00000055] ring-2 ring-white` : "border border-white/20 bg-white/[0.08]"
                  }`}
                >
                  {op}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto flex gap-3 pt-10">
          <button onClick={() => (etapa === 0 ? history.back() : setEtapa(etapa - 1))} aria-label="Voltar" className="flex size-[58px] items-center justify-center rounded-[20px] bg-white/10 text-2xl">‹</button>
          <button
            disabled={!podeSeguir}
            onClick={() => (etapa === total - 1 ? concluir() : setEtapa(etapa + 1))}
            className="h-[58px] flex-1 rounded-[20px] bg-white/90 font-lexend-exa text-xl font-bold text-[#2D2D2D] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            {etapa === total - 1 ? (editando ? "Salvar" : "Concluir") : "Próximo"}
          </button>
        </div>
      </div>
    </main>
  );
}
