import FooterSkinBoxd from "@/components/footer";
import { SkinTag } from "@/components/skinTag";
import { produtos, resenhas, tagsDaPele, usuarios } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

// Versão simples: a tela definitiva será desenhada no Figma.
export function generateStaticParams() {
  return usuarios.map((u) => ({ id: u.id }));
}

export default async function PerfilPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) notFound();
  const minhas = resenhas.filter((r) => r.autorId === usuario.id);

  return (
    <main className="bg-white/85 w-full min-h-screen flex flex-col">
      <div className="flex justify-between border-b border-[#464141] text-[#2D2D2D] pl-4.5 pr-4.5 pt-14 pb-4">
        <div className="text-2xl">Menu</div>
        <Link href="/home" className="font-syne font-extrabold text-2xl">
          SKINBOXD
        </Link>
        <div className="text-2xl">Foto</div>
      </div>

      <section className="flex flex-col items-center px-5 pt-8 text-center">
        <div className="size-24 rounded-full bg-[#464141]" />
        <h1 className="pt-3 font-lexend-exa text-xl font-medium text-black">{usuario.apelido}</h1>
        <div className="flex flex-wrap justify-center gap-1 pt-3">
          {tagsDaPele(usuario.pele).map((t) => (
            <SkinTag key={t}>{t}</SkinTag>
          ))}
        </div>
        {usuario.pele.ativos.length > 0 && (
          <p className="pt-2 font-lexend-exa text-[11px] text-black/70">Ativos em uso: {usuario.pele.ativos.join(", ")}</p>
        )}
      </section>

      <section className="px-5 pt-8 pb-12">
        <h2 className="font-lexend-exa text-base font-medium text-black">Resenhas</h2>
        <ul className="flex flex-col gap-3 pt-3">
          {minhas.map((r) => {
            const p = produtos.find((x) => x.id === r.produtoId);
            return (
              <li key={r.id} className="rounded-[15px] bg-[#D9D9D9] p-3">
                <Link href={`/produto/${r.produtoId}`} className="font-syne text-sm font-semibold">
                  {p ? `${p.brand} - ${p.title}` : r.produtoId}
                </Link>
                <p className="pt-1 font-lexend-exa text-[11px] text-black/80">{r.texto}</p>
              </li>
            );
          })}
        </ul>
      </section>
      <FooterSkinBoxd />
    </main>
  );
}
