import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { SkinTag } from "@/components/SkinTag";
import { produtos, resenhas, tagsDaPele, usuarioAtual, usuarios, nomeCompleto } from "@/lib/data";

// Tela ainda não desenhada no Figma: versão provisória para mostrar o perfil de pele ao clicar na foto.
export function generateStaticParams() {
  return [{ id: "eu" }, ...usuarios.map((u) => ({ id: u.id }))];
}

export default async function PerfilPage({ params }: PageProps<"/perfil/[id]">) {
  const { id } = await params;
  const u = id === "eu" ? usuarioAtual : usuarios.find((x) => x.id === id);
  if (!u) notFound();
  const minhas = resenhas.filter((r) => r.autorId === u.id);
  return (
    <main className="pb-[120px]">
      <Header />
      <section className="px-5 pt-6 text-center">
        <div className="mx-auto size-[96px] rounded-full bg-avatar" />
        <h1 className="mt-3 font-lexend-exa text-[20px] font-medium text-black">{u.apelido}</h1>
        <div className="mt-3 flex flex-wrap justify-center gap-1">
          {tagsDaPele(u.pele).map((t) => <SkinTag key={t}>{t}</SkinTag>)}
        </div>
        {u.pele.ativos.length > 0 && (
          <p className="mt-2 font-lexend-exa text-[10px] text-black/70">Ativos em uso: {u.pele.ativos.join(", ")}</p>
        )}
      </section>
      <section className="mt-8 px-5">
        <h2 className="font-lexend-exa text-[16px] font-medium text-black">Resenhas</h2>
        <ul className="mt-3 space-y-3">
          {minhas.map((r) => {
            const p = produtos.find((x) => x.id === r.produtoId)!;
            return (
              <li key={r.id} className="rounded-[15px] bg-card p-3">
                <p className="font-syne text-[13px] font-semibold">{nomeCompleto(p)}</p>
                <p className="mt-1 font-lexend-exa text-[10px] text-black/80">{r.texto}</p>
              </li>
            );
          })}
        </ul>
      </section>
      <BottomNav />
    </main>
  );
}
