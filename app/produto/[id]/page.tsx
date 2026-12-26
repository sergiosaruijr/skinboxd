import FooterSkinBoxd from "@/components/footer";
import { Reviews } from "@/components/reviews";
import { Stars } from "@/components/stars";
import { mediaNotas, produtos, resenhasDo } from "@/lib/data";
import Image from "next/image";
import { BottomNav } from "@/components/bottomNav";
import { TopBar } from "@/components/topBar";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return produtos.map((p) => ({ id: p.id }));
}

export default async function ProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const produto = produtos.find((p) => p.id === id);
  if (!produto) notFound();
  const { media, total } = mediaNotas(produto.id);

  return (
    <main className="bg-[#D9D9D9] w-full min-h-screen flex flex-col">
      <div className="bg-white/85">
        <TopBar voltar />
      </div>

      <article className="rounded-b-[15px] shadow-[0_4px_10px_#00000026]">
        <div className="flex justify-center pt-10">
          <Image src={produto.imageSrc} alt={`${produto.brand} ${produto.title}`} width={320} height={320} quality={90} priority className="h-auto w-[min(320px,80vw)]" />
        </div>
        <div className="px-5 pb-6">
          <h1 className="font-syne text-4xl font-extrabold uppercase leading-tight text-black/70">
            {produto.brand}
            <br />
            {produto.title}
          </h1>
          <div className="flex items-center gap-2 pt-3">
            <Stars nota={media} tamanho={20} cor="#CC0003" />
            <b className="font-lexend-exa text-base text-black">{total ? media.toFixed(1).replace(".", ",") : "–"}</b>
            <span className="font-lexend-exa text-[11px] text-black/60">
              ({total} {total === 1 ? "avaliação" : "avaliações"})
            </span>
          </div>
          <div className="pt-4 font-syne text-[13px] font-medium text-black">
            {produto.descricao.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </article>

      <Reviews produtoId={produto.id} iniciais={resenhasDo(produto.id)} />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
