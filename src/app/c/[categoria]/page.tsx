import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { BottomNav } from "@/components/BottomNav";
import { categorias, produtos } from "@/lib/data";

export function generateStaticParams() {
  return categorias.filter((c) => c.disponivel).map((c) => ({ categoria: c.id }));
}

export default async function CategoriaPage({ params }: PageProps<"/c/[categoria]">) {
  const { categoria } = await params;
  const cat = categorias.find((c) => c.id === categoria && c.disponivel);
  if (!cat) notFound();
  const lista = produtos.filter((p) => p.categoria === cat.id);
  return (
    <main className="pb-[120px]">
      <Header />
      <div className="px-5">
        <h1 className="mt-[19px] font-syne text-[28px] font-semibold text-[#2d2d2df0]">{cat.nome}</h1>
        <SearchBar />
        <div className="mt-[25px] grid grid-cols-2 gap-x-[28px] gap-y-[25px]">
          {lista.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
        {lista.length === 0 && <p className="mt-8 font-syne text-black/60">Nenhum produto ainda.</p>}
      </div>
      <BottomNav />
    </main>
  );
}
