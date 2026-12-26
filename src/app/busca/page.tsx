import { Suspense } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { BottomNav } from "@/components/BottomNav";
import { produtos, nomeCompleto } from "@/lib/data";

async function Resultados({ searchParams }: { searchParams: PageProps<"/busca">["searchParams"] }) {
  const { q } = await searchParams;
  const termo = (typeof q === "string" ? q : "").toLowerCase().trim();
  const lista = termo ? produtos.filter((p) => nomeCompleto(p).toLowerCase().includes(termo)) : produtos;
  return (
    <>
      <p className="mt-4 font-syne text-[14px] text-black/60">{termo ? `Resultados para "${termo}"` : "Todos os produtos"}</p>
      <div className="mt-4 grid grid-cols-2 gap-x-[28px] gap-y-[25px]">
        {lista.map((p) => <ProductCard key={p.id} produto={p} />)}
      </div>
    </>
  );
}

export default function Busca({ searchParams }: PageProps<"/busca">) {
  return (
    <main className="pb-[120px]">
      <Header />
      <div className="px-5">
        <SearchBar />
        <Suspense fallback={<p className="mt-4 font-syne text-[14px] text-black/60">Buscando...</p>}>
          <Resultados searchParams={searchParams} />
        </Suspense>
      </div>
      <BottomNav />
    </main>
  );
}
