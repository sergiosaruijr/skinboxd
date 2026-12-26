import Image from "next/image";
import Link from "next/link";
import { Stars } from "./Stars";
import { mediaNotas, nomeCompleto, type Produto } from "@/lib/data";

export function ProductCard({ produto }: { produto: Produto }) {
  const { media, total } = mediaNotas(produto.id);
  return (
    <Link
      href={`/p/${produto.id}`}
      className="relative block h-[260px] overflow-hidden rounded-[15px] bg-card shadow-[0_4px_10px_#00000026]"
    >
      <Image src={produto.imagem} alt={nomeCompleto(produto)} width={152} height={152} className="mx-auto mt-6 size-[152px] object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-[82px] rounded-b-[15px] bg-[#d9d9d9c7] px-[15px] pt-[13px]">
        <p className="font-syne text-[13px] font-medium leading-tight text-black">{nomeCompleto(produto)}</p>
        <div className="mt-[10px] flex items-center gap-[5px]">
          <Stars nota={media} />
          <span className="font-montserrat text-[7px] font-semibold text-[#7c7c7c]">
            ({total.toLocaleString("pt-BR")} {total === 1 ? "avaliação" : "avaliações"})
          </span>
        </div>
      </div>
    </Link>
  );
}
