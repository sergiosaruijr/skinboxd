import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Reviews } from "@/components/Reviews";
import { produtos, resenhasDo } from "@/lib/data";

export function generateStaticParams() {
  return produtos.map((p) => ({ id: p.id }));
}

export default async function ProdutoPage({ params }: PageProps<"/p/[id]">) {
  const { id } = await params;
  const p = produtos.find((x) => x.id === id);
  if (!p) notFound();
  return (
    <main className="bg-card">
      <div className="bg-white/85"><Header /></div>
      <article className="rounded-[15px] bg-card shadow-[0_4px_10px_#00000026]">
        <Image src={p.imagem} alt={`${p.marca} ${p.nome}`} width={402} height={402} priority className="mx-auto size-[402px] max-w-full object-cover" />
        <div className="-mt-[30px] rounded-b-[15px] bg-[#d9d9d9c7] px-[19px] pb-5">
          <h1 className="whitespace-nowrap font-syne text-[clamp(28px,9vw,40px)] font-extrabold uppercase leading-tight text-black/70">
            {p.marca}
            <br />
            {p.nome}
          </h1>
          <div className="mt-5 space-y-0 font-syne text-[13px] font-medium text-black">
            {p.descricao.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </article>
      <hr className="mx-[19px] mt-6 border-t border-bg" />
      <Reviews produtoId={p.id} iniciais={resenhasDo(p.id)} />
      <BottomNav />
    </main>
  );
}
