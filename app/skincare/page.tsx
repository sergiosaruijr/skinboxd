import FooterSkinBoxd from "@/components/footer";
import { BottomNav } from "@/components/bottomNav";
import { TopBar } from "@/components/topBar";
import { ProductCard } from "@/components/productCard";
import { mediaNotas, produtosDa } from "@/lib/data";

export default function SkincarePage() {
  return (
    <main className="bg-white/85 w-full min-h-screen flex flex-col">
      <TopBar voltar={true} />
      <h1 className="font-syne font-semibold text-2xl px-5 pt-5 text-[#2D2D2D]">
        Skincare
      </h1>
      <div className="grid grid-cols-2 gap-2 gap-y-4 px-5 pt-5 pb-28 md:pb-10">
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
