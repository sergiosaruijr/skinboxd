"use client";

import Link from "next/link";
import { useState } from "react";
import { SkinTag } from "./skinTag";
import { Stars } from "./stars";
import { mesAno, peleParecida, tagsDaPele, usuarioAtual, usuarios, type Resenha } from "@/lib/data";

const ROTULOS = ["", "Ruim", "Fraco", "Ok", "Bom!", "Ótimo!"];

interface ReviewsProps {
  produtoId: string;
  iniciais: Resenha[];
}

export function Reviews({ produtoId, iniciais }: ReviewsProps) {
  const [lista, setLista] = useState(iniciais);
  const [nota, setNota] = useState(4);
  const [texto, setTexto] = useState("");
  const [soParecidas, setSoParecidas] = useState(false);

  // Sem banco ainda: a resenha publicada fica só nesta aba do navegador.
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
      pele: usuarioAtual.pele,
    };
    setLista((l) => [nova, ...l]);
    setTexto("");
  }

  const visiveis = soParecidas ? lista.filter((r) => peleParecida(r.pele, usuarioAtual.pele)) : lista;

  return (
    <section className="px-5 pb-12">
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

      <div className="mt-8 flex items-center justify-between border-t border-black/60 pt-4">
        <h2 className="font-lexend-exa text-xl font-medium text-black">Outras avaliações</h2>
        <button
          onClick={() => setSoParecidas((v) => !v)}
          aria-pressed={soParecidas}
          className={`rounded-full border border-[#A85A5A] px-3 py-1 font-lexend-exa text-[10px] font-medium ${
            soParecidas ? "bg-[#A85A5A] text-white" : "text-[#A85A5A]"
          }`}
        >
          Peles como a minha
        </button>
      </div>

      <ul className="flex flex-col gap-5 pt-4">
        {visiveis.map((r) => {
          const autor = usuarios.find((u) => u.id === r.autorId);
          return (
            <li key={r.id}>
              <div className="flex items-center justify-between">
                <Link href={`/perfil/${r.autorId}`} className="flex items-center gap-2">
                  <span className="size-5 rounded-full bg-[#464141]" />
                  <span className="font-lexend-exa text-sm font-medium text-black">{autor?.apelido ?? "Você"}</span>
                </Link>
                <span className="font-lexend-exa text-[10px] font-medium text-black/80">{mesAno(r.data)}</span>
              </div>
              <div className="pt-1">
                <Stars nota={r.nota} tamanho={9} cor="#CC0003" />
              </div>
              <p className="pt-2 font-lexend-exa text-[11px] font-medium text-black/80">{r.texto}</p>
              <div className="flex flex-wrap gap-1 pt-2">
                {tagsDaPele(r.pele).map((t) => (
                  <SkinTag key={t}>{t}</SkinTag>
                ))}
              </div>
            </li>
          );
        })}
        {visiveis.length === 0 && (
          <li className="font-lexend-exa text-xs text-black/60">Nenhuma resenha de pele parecida com a sua ainda.</li>
        )}
      </ul>
    </section>
  );
}
