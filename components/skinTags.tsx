"use client";

import { GRUPOS_TAG, tagsAgrupadas, type PerfilPele } from "@/lib/data";
import { usePele } from "@/lib/local";

/**
 * Tags do perfil de pele, com uma cor por pergunta.
 * - compacto: só as pílulas, lado a lado (resenhas, prévia).
 * - completo: uma linha por pergunta com o nome dela (perfil).
 */
export function SkinTags({
  usuarioId,
  pele: inicial,
  completo = false,
  escuro = false,
  centralizar = false,
}: {
  usuarioId: string;
  pele: PerfilPele;
  completo?: boolean;
  escuro?: boolean;
  centralizar?: boolean;
}) {
  const pele = usePele(usuarioId, inicial);
  const grupos = tagsAgrupadas(pele);
  const pilula = "rounded-full px-3 py-1 font-lexend-exa text-[11px] font-medium";

  if (!completo) {
    return (
      <div className={`flex flex-wrap gap-1.5 ${centralizar ? "justify-center" : ""}`}>
        {grupos.flatMap((g) => g.itens.map((t) => <span key={g.grupo + t} className={`${pilula} ${GRUPOS_TAG[g.grupo].classe}`}>{t}</span>))}
      </div>
    );
  }

  return (
    <dl className={`flex w-full flex-col gap-3 rounded-[22px] p-4 text-left ${escuro ? "bg-white/[0.07]" : "bg-black/5"}`}>
      {grupos.map((g) => (
        <div key={g.grupo} className="flex flex-col gap-1.5">
          <dt className={`font-lexend-exa text-[10px] uppercase tracking-widest ${escuro ? "text-white/50" : "text-black/50"}`}>{GRUPOS_TAG[g.grupo].rotulo}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {g.itens.map((t) => (
              <span key={t} className={`${pilula} ${GRUPOS_TAG[g.grupo].classe}`}>{t}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
