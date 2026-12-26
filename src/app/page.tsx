import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { BottomNav } from "@/components/BottomNav";
import { categorias } from "@/lib/data";

export default function Inicio() {
  return (
    <main className="pb-[120px]">
      <Header titulo="SKINBOXD" />
      <div className="px-[21px]">
        <SearchBar />
        <div className="mt-[17px] grid grid-cols-2 gap-x-[5px] gap-y-[21px]">
          {categorias.map((c) => {
            const card = (
              <div className="relative h-[263px] overflow-hidden rounded-[15px]">
                <Image src={c.imagem} alt="" fill sizes="200px" className={`object-cover ${c.disponivel ? "" : "grayscale-[60%]"}`} />
                <span className="absolute inset-0 flex flex-col items-center justify-center font-syne text-[28px] font-semibold text-white [text-shadow:0_4px_4px_#00000040]">
                  {c.nome}
                  {!c.disponivel && <span className="mt-1 text-[12px] font-medium tracking-wide">em breve</span>}
                </span>
              </div>
            );
            return c.disponivel ? (
              <Link key={c.id} href={`/c/${c.id}`}>{card}</Link>
            ) : (
              <div key={c.id} aria-disabled>{card}</div>
            );
          })}
        </div>
        <Link href="/rotina" className="relative mt-7 block h-[172px] overflow-hidden rounded-[15px] bg-white">
          <Image src="/figma/cat-rotina.png" alt="" width={400} height={267} className="absolute -top-[78px] left-0 h-[267px] w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center font-syne text-[36px] font-semibold text-white [text-shadow:0_4px_4px_#00000040]">
            Rotina
          </span>
        </Link>
      </div>
      <BottomNav />
    </main>
  );
}
