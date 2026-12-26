import FooterSkinBoxd from "@/components/footer";
import { Reviews } from "@/components/reviews";
import { produtos, resenhasDo } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return produtos.map((p) => ({ id: p.id }));
}

export default async function ProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const produto = produtos.find((p) => p.id === id);
  if (!produto) notFound();

  return (
    <main className="bg-[#D9D9D9] w-full min-h-screen flex flex-col">
      <div className="flex justify-between border-b border-[#464141] text-[#2D2D2D] pl-4.5 pr-4.5 pt-14 pb-4 bg-white/85">
        <div className="text-2xl">Menu</div>
        <Link href="/home" className="font-syne font-extrabold text-2xl">
          SKINBOXD
        </Link>
        <div className="text-2xl">Foto</div>
      </div>

      <article className="rounded-b-[15px] shadow-[0_4px_10px_#00000026]">
        <div className="flex justify-center pt-10">
          <Image src={produto.imageSrc} alt={`${produto.brand} ${produto.title}`} width={320} height={320} priority />
        </div>
        <div className="px-5 pb-6">
          <h1 className="font-syne text-4xl font-extrabold uppercase leading-tight text-black/70">
            {produto.brand}
            <br />
            {produto.title}
          </h1>
          <div className="pt-4 font-syne text-[13px] font-medium text-black">
            {produto.descricao.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </article>

      <Reviews produtoId={produto.id} iniciais={resenhasDo(produto.id)} />
      <FooterSkinBoxd />
    </main>
  );
}
