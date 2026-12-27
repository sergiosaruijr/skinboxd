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

      {/* Desktop: capa larga no estilo Letterboxd, feita da própria foto do produto */}
      <div className="relative hidden h-[420px] overflow-hidden bg-[#2D2D2D] md:block" aria-hidden>
        <Image src={produto.imageSrc} alt="" fill sizes="100vw" quality={60} className="scale-125 object-cover opacity-70 blur-2xl saturate-150" />
        <div className="absolute inset-y-0 left-1/2 w-[min(900px,70vw)] -translate-x-1/2">
          <Image src={produto.imageSrc} alt="" fill sizes="900px" quality={90} className="object-contain object-center py-10 opacity-90 drop-shadow-[0_30px_40px_#00000080]" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#2D2D2D_100%)] opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#D9D9D9]" />
      </div>

      <article className="rounded-b-[15px] shadow-[0_4px_10px_#00000026] md:rounded-none md:shadow-none">
        <div className="md:mx-auto md:grid md:max-w-6xl md:grid-cols-[260px_1fr] md:gap-12 md:px-5">
          {/* Foto: no celular centralizada; no desktop vira "pôster" sobre a capa */}
          <div className="flex justify-center pt-10 md:relative md:z-10 md:-mt-[170px] md:block md:pt-0">
            <div className="md:flex md:aspect-[3/4] md:items-center md:justify-center md:rounded-[18px] md:bg-white md:p-6 md:shadow-[0_20px_40px_#00000040] md:ring-1 md:ring-black/5">
              <Image src={produto.imageSrc} alt={`${produto.brand} ${produto.title}`} width={320} height={320} quality={90} priority className="h-auto w-[min(320px,80vw)] md:w-full" />
            </div>
          </div>
          <div className="px-5 pb-6 md:px-0 md:pt-2">
            <h1 className="font-syne text-4xl font-extrabold uppercase leading-tight text-black/70 md:text-5xl">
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
            <div className="max-w-2xl pt-4 font-syne text-[13px] font-medium text-black md:text-[15px]">
              {produto.descricao.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </div>
      </article>

      <div className="md:mx-auto md:w-full md:max-w-6xl md:pl-[calc(260px+3rem)]">
        <Reviews produtoId={produto.id} iniciais={resenhasDo(produto.id)} />
      </div>
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
