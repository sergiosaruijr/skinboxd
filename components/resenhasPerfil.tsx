"use client";

import { Stars } from "@/components/stars";
import { mesAno, produtos, resenhas, usuarioAtual, type Resenha } from "@/lib/data";
import { lerMinhasResenhas } from "@/lib/local";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Só as resenhas de quem é o dono do perfil. As da pessoa logada incluem as salvas no navegador.
function useResenhasDe(usuarioId: string) {
  const fixas = resenhas.filter((r) => r.autorId === usuarioId);
  const [locais, setLocais] = useState<Resenha[]>([]);
  useEffect(() => {
    if (usuarioId !== usuarioAtual.id) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o navegador só pode ser lido depois de montar
    setLocais(lerMinhasResenhas().filter((r) => r.autorId === usuarioId));
  }, [usuarioId]);
  return [...locais, ...fixas];
}

export function NumeroResenhas({ usuarioId }: { usuarioId: string }) {
  return <>{useResenhasDe(usuarioId).length}</>;
}

export function ResenhasPerfil({ usuarioId }: { usuarioId: string }) {
  const lista = useResenhasDe(usuarioId);
  return (
    <ul className="flex flex-col gap-3 pt-4">
      {lista.length === 0 && <li className="font-lexend-exa text-xs text-white/60">Ainda sem resenhas.</li>}
      {lista.map((r) => {
        const p = produtos.find((x) => x.id === r.produtoId);
        return (
          <li key={r.id}>
            <Link href={`/produto/${r.produtoId}`} className="flex gap-3 rounded-[20px] bg-white p-3 text-[#2D2D2D]">
              {p && (
                <div className="relative size-[72px] shrink-0 overflow-hidden rounded-[14px] bg-[#F1E4DF]">
                  <Image src={p.imageSrc} alt="" fill sizes="72px" quality={90} className="object-contain p-1" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-lexend-exa text-[10px] uppercase text-[#A85A5A]">{p?.brand}</p>
                <b className="block truncate font-syne text-sm">{p?.title}</b>
                <div className="flex items-center gap-2 pt-0.5">
                  <Stars nota={r.nota} tamanho={12} />
                  <span className="font-lexend-exa text-[9px] text-black/50">{mesAno(r.data)}</span>
                </div>
                <p className="line-clamp-2 pt-1 font-lexend-exa text-[10px] text-black/70">{r.texto}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
