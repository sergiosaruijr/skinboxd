import Image from "next/image";

type Variante = "azul" | "vermelho-sm";

const arquivos: Record<Variante, { cheia: string; vazia: string; w: number; h: number; gap: number }> = {
  azul: { cheia: "/figma/star-blue.svg", vazia: "/figma/star-blue-empty.svg", w: 15.5, h: 15, gap: 1 },
  "vermelho-sm": { cheia: "/figma/star-red-sm.svg", vazia: "/figma/star-red-sm-empty.svg", w: 8, h: 8, gap: 2 },
};

export function Stars({ nota, variante = "azul" }: { nota: number; variante?: Variante }) {
  const a = arquivos[variante];
  return (
    <span className="inline-flex" style={{ gap: a.gap }} aria-label={`${nota} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Image key={i} src={i <= Math.round(nota) ? a.cheia : a.vazia} alt="" width={a.w} height={a.h} />
      ))}
    </span>
  );
}
