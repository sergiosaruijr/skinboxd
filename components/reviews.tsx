"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Stars } from "./stars";
import { mesAno, peleParecida, usuarioAtual, usuarios, type Resenha, type Usuario } from "@/lib/data";
import { avisar, usePele } from "@/lib/local";
import { SkinTags } from "./skinTags";

const ROTULOS = ["", "Ruim", "Fraco", "Ok", "Bom!", "Ótimo!"];
const chaveLocal = (produtoId: string) => `skinboxd:resenhas:${produtoId}`;

interface ReviewsProps {
  produtoId: string;
  iniciais: Resenha[];
}

export function Reviews({ produtoId, iniciais }: ReviewsProps) {
    const [nota, setNota] = useState(4);
  const [texto, setTexto] = useState("");
  const [soParecidas, setSoParecidas] = useState(false);
  const [previa, setPrevia] = useState<Usuario | null>(null);
  const [minhas, setMinhas] = useState<Resenha[]>([]);
  const minhaPele = usePele(usuarioAtual.id, usuarioAtual.pele);

  // Sem banco ainda: as suas resenhas ficam salvas neste navegador (somem ao "Sair").
  useEffect(() => {
    try {
      const salvas: Resenha[] = JSON.parse(localStorage.getItem(chaveLocal(produtoId)) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lê o navegador só depois de montar
      setMinhas(salvas);
    } catch {}
  }, [produtoId]);

  function salvar(novas: Resenha[]) {
    setMinhas(novas);
    localStorage.setItem(chaveLocal(produtoId), JSON.stringify(novas));
  }

  function publicar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    const nova: Resenha = {
      id: `local-${Date.now()}`,
      produtoId,
      autorId: usuarioAtual.id,
      nota,
      texto: texto.trim(),
      data: new Date().toISOString().slice(0, 10),
      pele: minhaPele,
    };
    salvar([nova, ...minhas]);
    setTexto("");
    avisar("Resenha publicada", "Obrigado por compartilhar sua opinião!");
  }

  const lista = [...minhas, ...iniciais];
  const visiveis = soParecidas ? lista.filter((r) => peleParecida(r.pele, minhaPele)) : lista;

  return (
    <section className="px-5 pb-28 md:pb-12">
      <h2 className="pt-5 font-lexend-exa text-xl font-medium text-black">Sua Avaliação</h2>

      <form onSubmit={publicar} className="flex flex-col gap-4 pt-4">
        <div className="flex flex-col items-center justify-center rounded-[20px] bg-[#CC0003]/20 py-5">
          <div className="flex gap-1" role="radiogroup" aria-label="Nota">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={nota === i}
                aria-label={`${i} estrelas`}
                onClick={() => setNota(i)}
              >
                <Stars nota={i <= nota ? 1 : 0} tamanho={32} cor="#CC0003" quantidade={1} />
              </button>
            ))}
          </div>
          <p className="pt-1 font-syne text-xl font-medium text-black">{ROTULOS[nota]}</p>
        </div>

        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva um comentário..."
          className="h-24 resize-none rounded-[15px] border border-black/20 bg-[#D9D9D9] px-5 py-3 font-syne text-base font-medium text-black outline-none placeholder:text-black/60"
        />
        <button className="h-10 rounded-[10px] border border-black/30 bg-[#AF0003] font-syne text-base font-medium text-white">
          Publicar Avaliação
        </button>
      </form>

      <div className="mt-10 border-t border-black/20 pt-6">
        <h2 className="font-lexend-exa text-xl font-medium text-black">Outras avaliações</h2>
        <div className="mt-4 flex rounded-full bg-black/10 p-1" role="tablist" aria-label="Filtrar avaliações">
          {[
            { valor: false, rotulo: "Todas" },
            { valor: true, rotulo: "Peles como a minha" },
          ].map((op) => (
            <button
              key={op.rotulo}
              role="tab"
              aria-selected={soParecidas === op.valor}
              onClick={() => setSoParecidas(op.valor)}
              className={`flex-1 rounded-full py-2.5 font-lexend-exa text-xs font-medium transition-colors ${
                soParecidas === op.valor ? "bg-[#2D2D2D] text-white shadow" : "text-black/60"
              }`}
            >
              {op.rotulo}
            </button>
          ))}
        </div>
        {soParecidas && (
          <p className="pt-2 font-lexend-exa text-[10px] text-black/50">Mesmo tipo de pele que o seu ou alguma preocupação em comum.</p>
        )}
      </div>

      <ul className="flex flex-col gap-3 pt-4">
        {visiveis.map((r) => {
          const autor = usuarios.find((u) => u.id === r.autorId);
          const minha = r.id.startsWith("local-");
          return (
            <li key={r.id} className={`rounded-[18px] p-3 ${minha ? "bg-white" : "bg-white/50"}`}>
              <div className="flex items-start justify-between gap-2">
                {/* Toque na foto ou no nome: abre a prévia do perfil de pele */}
                <button onClick={() => autor && setPrevia(autor)} className="group flex items-center gap-2.5 text-left" aria-label={`Ver perfil de pele de ${autor?.apelido}`}>
                  <span className="relative size-10 shrink-0 rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C] ring-2 ring-[#CC0003] ring-offset-2 ring-offset-[#D9D9D9] transition-transform group-active:scale-95">
                    <span className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-[#CC0003] text-[9px] text-white">+</span>
                  </span>
                  <span>
                    <span className="block font-lexend-exa text-sm font-medium text-black">{minha ? "Você" : autor?.apelido}</span>
                    <span className="block font-lexend-exa text-[9px] text-[#A85A5A]">Pele {r.pele.tipo.toLowerCase()}{r.pele.sensivel ? " · sensível" : ""} · ver perfil</span>
                  </span>
                </button>
                <span className="font-lexend-exa text-[10px] font-medium text-black/60">{mesAno(r.data)}</span>
              </div>
              <div className="pt-2">
                <Stars nota={r.nota} tamanho={11} cor="#CC0003" />
              </div>
              <p className="pt-1.5 font-lexend-exa text-[11px] font-medium text-black/80">{r.texto}</p>
              {minha && (
                <button onClick={() => salvar(minhas.filter((x) => x.id !== r.id))} className="pt-2 font-lexend-exa text-[10px] text-[#CC0003] underline">
                  Apagar minha avaliação
                </button>
              )}
            </li>
          );
        })}
        {visiveis.length === 0 && (
          <li className="font-lexend-exa text-xs text-black/60">Nenhuma resenha de pele parecida com a sua ainda.</li>
        )}
      </ul>

      {/* Prévia do perfil: aparece por cima, sem sair da página do produto */}
      {previa && (
        <div className="fixed inset-0 z-50 flex items-end" role="dialog" aria-label={`Perfil de pele de ${previa.apelido}`}>
          <button aria-label="Fechar" onClick={() => setPrevia(null)} className="absolute inset-0 bg-black/50" />
          <div className="relative w-full rounded-t-[28px] bg-[#2D2D2D] px-6 pb-10 pt-3 text-white">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-white/25" />
            <div className="flex items-center gap-4 pt-5">
              <span className="size-16 rounded-full border-[3px] border-[#CC0003] bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
              <div>
                <p className="font-syne text-xl font-bold">{previa.apelido}</p>
                <p className="font-lexend-exa text-[10px] text-white/60">Perfil de pele hoje</p>
              </div>
            </div>
            <div className="pt-4">
              <SkinTags usuarioId={previa.id} pele={previa.pele} />
            </div>
            <Link href={`/perfil/${previa.id}`} className="mt-6 flex h-12 items-center justify-center rounded-[16px] bg-white font-lexend-exa text-sm font-bold text-[#2D2D2D]">
              Ver perfil completo
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
