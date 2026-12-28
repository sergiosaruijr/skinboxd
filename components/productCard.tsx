import Image from "next/image";
import Link from "next/link";
import { Stars } from "./stars";

interface ProductCardProps {
  title: string;
  imageSrc: string;
  altText: string;
  brand: string;
  sizeClassName?: string;
  href?: string;
  nota?: number;
  totalAvaliacoes?: number;
}

export function ProductCard({
  title,
  imageSrc,
  altText,
  brand,
  sizeClassName = "",
  href,
  nota = 0,
  totalAvaliacoes = 0,
}: ProductCardProps) {
  const card = (
    <div
      className={`flex flex-col relative group overflow-hidden rounded-2xl cursor-pointer w-full ${sizeClassName} border-2`}
    >
      <div className=" flex justify-center items-center">
        <Image src={imageSrc} alt={altText} width={150} height={150} quality={90} sizes="(max-width: 640px) 45vw, 200px" className="aspect-square h-auto w-full object-contain" />
      </div>
      <div className=" flex flex-col gap-3 px-3 py-3">
        <p className="font-syne font-medium text-sm text-black">
          {brand}
          <br />
          {title}
        </p>
        <div className="flex items-center justify-between gap-2 text-[#7C7C7C]">
          <Stars nota={nota} />
          <p className="whitespace-nowrap font-lexend-exa text-[8px]">
            ({totalAvaliacoes} {totalAvaliacoes === 1 ? "avaliação" : "avaliações"})
          </p>
        </div>
      </div>
    </div>
  );

  return href ? <Link href={href}>{card}</Link> : card;
}
