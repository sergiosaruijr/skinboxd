import FooterSkinBoxd from "@/components/footer";
import { BottomNav } from "@/components/bottomNav";
import { TopBar } from "@/components/topBar";
import { ProductCard } from "@/components/productCard";
import { mediaNotas, produtosDa } from "@/lib/data";

export default function SkincarePage() {
  return (
    <main className="bg-white/85 w-full min-h-screen flex flex-col">
      <TopBar voltar={true} />
      <h1 className="mx-auto w-full max-w-6xl font-syne font-semibold text-2xl md:text-3xl px-5 pt-5 text-[#2D2D2D]">
        Skincare
      </h1>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-2 gap-y-4 px-5 pt-5 pb-28 md:grid-cols-4 md:gap-5 lg:grid-cols-5 md:pb-14">
        {produtosDa("skincare").map((product) => {
          const { media, total } = mediaNotas(product.id);
          return (
            <ProductCard
              key={product.id}
              title={product.title}
              imageSrc={product.imageSrc}
              brand={product.brand}
              altText={`${product.brand} ${product.title}`}
              href={`/produto/${product.id}`}
              nota={media}
              totalAvaliacoes={total}
            />
          );
        })}
      </div>
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
