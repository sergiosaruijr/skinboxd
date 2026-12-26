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

// Explicações do botão "?" de cada pergunta.
const AJUDA: Record<Chave, { intro: string; itens: Record<string, string> }> = {
  tipo: {
    intro: "Observe sua pele umas 2 horas depois de lavar o rosto, sem passar nada.",
    itens: {
      Oleosa: "Brilho no rosto todo e poros mais visíveis.",
      Mista: "Oleosa na zona T (testa, nariz e queixo) e normal ou seca nas bochechas.",
      Seca: "Repuxa, descasca ou fica áspera, quase sem brilho.",
      Normal: "Nem brilho demais nem repuxando, sem grandes incômodos.",
    },
  },
  sensibilidade: {
    intro: "Pense em como sua pele reage a produtos novos.",
    itens: {
      Sensível: "Arde, coça ou fica vermelha com facilidade, principalmente com perfume ou ácidos.",
      "Não sensível": "Raramente reage a produtos novos.",
    },
  },
  subtom: {
    intro: "É a cor por baixo do tom da pele. Ajuda a escolher base e corretivo. Olhe as veias do pulso na luz natural.",
    itens: {
      Frio: "Veias mais azuladas; prata costuma combinar melhor.",
      Quente: "Veias mais esverdeadas; dourado costuma combinar melhor.",
      Neutro: "Difícil dizer; prata e dourado combinam.",
      Oliva: "Fundo levemente esverdeado ou acinzentado.",
      "Não sei": "Tudo bem! Dá para mudar depois.",
    },
  },
  preocupacoes: {
    intro: "O que você quer melhorar ou acompanhar na pele.",
    itens: {
      Acne: "Espinhas, cravos ou inflamações.",
      Manchas: "Marcas escuras de acne, sol ou melasma.",
      Rosácea: "Vermelhidão que vai e volta, às vezes com ardência.",
      Poros: "Poros dilatados ou aparentes.",
      Linhas: "Linhas finas e sinais de idade.",
      Desidratação: "Falta de água: pele sem viço, mesmo podendo ser oleosa.",
      Olheiras: "Escurecimento ou inchaço embaixo dos olhos.",
    },
  },
  ativos: {
    intro: "Ingredientes fortes que você usa hoje. Isso muda como outros produtos reagem na sua pele.",
    itens: {
      "Ácido salicílico": "Limpa os poros; comum para acne e oleosidade.",
      "Ácido glicólico": "Esfolia a superfície; ajuda em textura e manchas.",
      "Ácido azelaico": "Ajuda em manchas, acne e rosácea.",
      Retinol: "Renovação da pele; textura, linhas e acne.",
      Tretinoína: "Versão de receita, mais forte que o retinol.",
      Niacinamida: "Controla oleosidade e fortalece a barreira da pele.",
      "Vitamina C": "Antioxidante; ajuda no viço e nas manchas.",
    },
  },
  clima: {
    intro: "O clima de onde você mora muda como os produtos funcionam. Usamos só isso, nunca sua localização.",
    itens: {
      Úmido: "Calor e umidade, como no litoral.",
      Seco: "Ar seco, pouca chuva.",
      Frio: "Temperaturas baixas boa parte do ano.",
      Varia: "Muda bastante ao longo do ano.",
    },
  },
};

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
  const [ajuda, setAjuda] = useState(false);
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
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-7 pb-10">
        <div className="flex justify-center pt-14">
          <span className="font-syne text-[26px] font-extrabold text-[#CC0003] drop-shadow">SKINBOXD</span>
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

        <div className="flex items-start justify-center gap-2 pt-5">
          <h1 className="text-center font-syne text-[30px] font-bold leading-tight">{passo.titulo}</h1>
          <button onClick={() => setAjuda(true)} aria-label="O que significa cada opção?" className="mt-1.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/40 font-lexend-exa text-sm font-bold text-white/80">?</button>
        </div>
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
        {!passo.obrigatorio && (
          <button onClick={() => (etapa === total - 1 ? concluir() : setEtapa(etapa + 1))} className="mx-auto mt-4 rounded-full border border-white/25 px-6 py-2 font-lexend-exa text-xs text-white/80">
            Pular esta pergunta
          </button>
        )}
      </div>
      {ajuda && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-label="Ajuda">
          <button aria-label="Fechar" onClick={() => setAjuda(false)} className="absolute inset-0 bg-black/60" />
          <div className="relative max-h-[75vh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-[#2D2D2D] px-6 pb-10 pt-6">
            <h2 className="font-syne text-xl font-bold">{GRUPOS_TAG[passo.chave].rotulo}</h2>
            <p className="pt-1 font-lexend-exa text-[11px] text-white/60">{AJUDA[passo.chave].intro}</p>
            <dl className="flex flex-col gap-3 pt-4">
              {Object.entries(AJUDA[passo.chave].itens).map(([op, txt]) => (
                <div key={op}>
                  <dt className={`inline-block rounded-full px-3 py-1 font-lexend-exa text-[11px] font-medium ${GRUPOS_TAG[passo.chave].classe}`}>{op}</dt>
                  <dd className="pt-1 font-lexend-exa text-[11px] leading-relaxed text-white/75">{txt}</dd>
                </div>
              ))}
            </dl>
            <p className="pt-4 font-lexend-exa text-[10px] text-white/40">Isto não é orientação médica. Na dúvida, procure um dermatologista.</p>
            <button onClick={() => setAjuda(false)} className="mt-5 h-12 w-full rounded-[16px] bg-white font-lexend-exa text-sm font-bold text-[#2D2D2D]">Entendi</button>
          </div>
        </div>
      )}
    </main>
  );
}
