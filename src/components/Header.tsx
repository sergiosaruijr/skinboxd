import Link from "next/link";

export function Header({ titulo = "SkinBoxd" }: { titulo?: string }) {
  return (
    <header className="px-5 pt-[59px]">
      <div className="flex h-[50px] items-center justify-between">
        <button aria-label="Abrir menu" className="flex w-[30px] flex-col gap-[6px]">
          <span className="h-[3px] w-full rounded bg-bg" />
          <span className="h-[3px] w-full rounded bg-bg" />
          <span className="h-[3px] w-full rounded bg-bg" />
        </button>
        <Link
          href="/"
          className="font-syne text-[25px] font-extrabold text-bg [text-shadow:0_4px_4px_#00000026]"
        >
          {titulo}
        </Link>
        <Link href="/perfil/eu" aria-label="Meu perfil" className="size-[50px] rounded-full bg-avatar" />
      </div>
      <hr className="mt-[14px] border-t border-bg" />
    </header>
  );
}
