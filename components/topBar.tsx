import Link from "next/link";

// Cabeçalho das telas internas: menu, logo e foto.
export function TopBar({ claro = false }: { claro?: boolean }) {
  const cor = claro ? "text-white" : "text-[#2D2D2D]";
  const traco = claro ? "bg-white" : "bg-[#2D2D2D]";
  return (
    <div className="flex items-center justify-between px-5 pt-14">
      <button aria-label="Abrir menu" className="flex w-[26px] flex-col gap-[5px]">
        <span className={`h-[3px] rounded ${traco}`} />
        <span className={`h-[3px] rounded ${traco}`} />
        <span className={`h-[3px] rounded ${traco}`} />
      </button>
      <Link href="/home" className={`font-syne text-[22px] font-extrabold drop-shadow-md ${cor}`}>
        SkinBoxd
      </Link>
      {claro ? <span className="w-11" /> : <Link href="/perfil/sergio" aria-label="Meu perfil" className="size-11 rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />}
    </div>
  );
}
