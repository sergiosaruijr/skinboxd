"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SkinTag } from "./SkinTag";
import { Stars } from "./Stars";
import { mesAno, peleParecida, tagsDaPele, usuarioAtual, usuarios, type Resenha } from "@/lib/data";

const rotulos = ["", "Ruim", "Fraco", "Ok", "Bom!", "Ótimo!"];

export function Reviews({ produtoId, iniciais }: { produtoId: string; iniciais: Resenha[] }) {
  const [lista, setLista] = useState(iniciais);
  const [nota, setNota] = useState(4);
  const [texto, setTexto] = useState("");
  const [soParecidas, setSoParecidas] = useState(false);

  // Sem banco ainda: a resenha publicada fica só nesta sessão do navegador.
  function publicar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    setLista((l) => [
      { id: `local-${Date.now()}`, produtoId, autorId: usuarioAtual.id, nota, texto: texto.trim(), data: new Date().toISOString().slice(0, 10), pele: usuarioAtual.pele },
      ...l,
    ]);
    setTexto("");
  }

  const visiveis = soParecidas ? lista.filter((r) => peleParecida(r.pele, usuarioAtual.pele)) : lista;

  return (
    <section className="px-[23px] pb-[140px]">
      <h2 className="mt-4 font-lexend-exa text-[20px] font-medium text-black">Sua Avaliação</h2>
      <form onSubmit={publicar}>
        <div className="mt-[14px] flex h-[101px] flex-col items-center justify-center rounded-[20px] bg-[#cc000330]">
          <div className="flex gap-[2px]" role="radiogroup" aria-label="Nota">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={nota === i} aria-label={`${i} estrelas`} onClick={() => setNota(i)}>
                <Image src={i <= nota ? "/figma/star-red-lg.svg" : "/figma/star-red-lg-empty.svg"} alt="" width={33} height={32} />
              </button>
            ))}
          </div>
          <p className="mt-1 font-syne text-[20px] font-medium text-black">{rotulos[nota]}</p>
        </div>
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva um comentário..."
          className="mt-4 h-[94px] w-full resize-none rounded-[15px] border border-black/20 bg-card px-[22px] py-[14px] font-syne text-[16px] font-medium text-black outline-none placeholder:text-black/60"
        />
        <button className="mt-[25px] h-[39px] w-full rounded-[10px] border border-black/30 bg-vermelho-escuro font-syne text-[16px] font-medium text-white">
          Publicar Avaliação
        </button>
      </form>

      <hr className="mt-8 border-t border-black/60" />
      <div className="mt-4 flex items-center justify-between">
        <h2 className="font-lexend-exa text-[20px] font-medium text-black">Outras avaliações</h2>
        <button
          onClick={() => setSoParecidas((v) => !v)}
          aria-pressed={soParecidas}
          className={`rounded-[20px] border border-tag px-3 py-1 font-lexend-exa text-[10px] font-medium ${soParecidas ? "bg-tag text-white" : "text-tag"}`}
        >
          Peles como a minha
        </button>
      </div>

      <ul className="mt-4 space-y-[22px]">
        {visiveis.map((r) => {
          const autor = usuarios.find((x) => x.id === r.autorId);
          return (
            <li key={r.id}>
              <div className="flex items-center justify-between">
                <Link href={`/perfil/${r.autorId}`} className="flex items-center gap-[6px]">
                  <span className="size-5 rounded-full bg-avatar" />
                  <span className="font-lexend-exa text-[14px] font-medium text-black">{autor?.apelido ?? "Você"}</span>
                </Link>
                <span className="font-lexend-exa text-[10px] font-medium text-black/80">{mesAno(r.data)}</span>
              </div>
              <div className="mt-1"><Stars nota={r.nota} variante="vermelho-sm" /></div>
              <p className="mt-2 font-lexend-exa text-[10px] font-medium text-black/80">{r.texto}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {tagsDaPele(r.pele).map((t) => <SkinTag key={t}>{t}</SkinTag>)}
              </div>
            </li>
          );
        })}
        {visiveis.length === 0 && <li className="font-lexend-exa text-[11px] text-black/60">Nenhuma resenha de pele parecida com a sua ainda.</li>}
      </ul>
    </section>
  );
}
