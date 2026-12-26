import { BottomNav } from "@/components/bottomNav";
import FooterSkinBoxd from "@/components/footer";
import { Stars } from "@/components/stars";
import { TopBar } from "@/components/topBar";
import { grupos, mesAno, produtos, resenhas, tagsDaPele, usuarioAtual, usuarios } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return usuarios.map((u) => ({ id: u.id }));
}

// Cores alternadas para as tags: vermelho da marca, rosado e azul claro.
const COR_TAG = ["bg-[#CC0003] text-white", "bg-[#A85A5A] text-white", "bg-[#A6E7F9] text-[#2B7A90]"];

export default async function PerfilPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) notFound();

  const minhas = resenhas.filter((r) => r.autorId === usuario.id);
  const souEu = usuario.id === usuarioAtual.id;
  const sequencia = grupos.flatMap((g) => g.membros).find((m) => m.usuarioId === usuario.id)?.sequencia ?? 0;
  const tags = tagsDaPele(usuario.pele);
  const stats = [
    { valor: minhas.length, rotulo: "Resenhas" },
    { valor: sequencia, rotulo: "Dias seguidos" },
    { valor: grupos.filter((g) => g.membros.some((m) => m.usuarioId === usuario.id)).length, rotulo: "Grupos" },
  ];

  return (
    <main className="min-h-screen bg-[#2D2D2D] flex flex-col text-white">
      {/* Capa com degradê da marca */}
      <div className="relative h-[230px] bg-[linear-gradient(135deg,#CC0003_0%,#A85A5A_55%,#58C4E2_130%)]">
        <div className="absolute -left-10 top-24 size-40 rounded-full bg-white/10" />
        <div className="absolute right-6 top-10 size-20 rounded-full bg-white/10" />
        <div className="relative"><TopBar claro voltar /></div>
      </div>

      <section className="-mt-[70px] flex flex-col items-center px-6 text-center">
        <div className="relative z-10 size-[130px] rounded-full border-[5px] border-[#2D2D2D] bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
        <h1 className="pt-3 font-syne text-[26px] font-bold">{usuario.apelido}</h1>
        <p className="font-lexend-exa text-[11px] text-white/60">Pele {usuario.pele.tipo.toLowerCase()}</p>

        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {tags.map((t, i) => (
            <span key={t} className={`rounded-full px-4 py-1.5 font-lexend-exa text-xs font-medium ${COR_TAG[i % 3]}`}>{t}</span>
          ))}
        </div>
        {usuario.pele.ativos.length > 0 && (
          <p className="pt-3 font-lexend-exa text-[11px] text-white/70">Ativos em uso: {usuario.pele.ativos.join(", ")}</p>
        )}

        <div className="mt-6 flex w-full rounded-[22px] bg-white/[0.07] py-4">
          {stats.map((s, i) => (
            <div key={s.rotulo} className={`flex flex-1 flex-col items-center ${i > 0 ? "border-l border-white/10" : ""}`}>
              <b className="font-lexend-exa text-[22px]">{s.valor}</b>
              <span className="font-lexend-exa text-[10px] text-white/60">{s.rotulo}</span>
            </div>
          ))}
        </div>

        {souEu ? (
          <Link href="/cadastro" className="mt-4 w-full rounded-[18px] border border-white/20 py-3 font-lexend-exa text-sm font-semibold">Editar perfil de pele</Link>
        ) : (
          <button className="mt-4 w-full rounded-[18px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] py-3 font-lexend-exa text-sm font-semibold shadow-[0_8px_20px_#CC000340]">
            Convidar para um grupo
          </button>
        )}
      </section>

      <section className="px-6 pt-8">
        <div className="flex gap-6 border-b border-white/10 font-syne text-[15px] font-semibold">
          <span className="border-b-[3px] border-[#CC0003] pb-2">Resenhas</span>
          <span className="pb-2 text-white/40">Rotina</span>
          <span className="pb-2 text-white/40">Evolução</span>
        </div>

        <ul className="flex flex-col gap-3 pt-4">
          {minhas.length === 0 && <li className="font-lexend-exa text-xs text-white/60">Ainda sem resenhas.</li>}
          {minhas.map((r) => {
            const p = produtos.find((x) => x.id === r.produtoId);
            return (
              <li key={r.id}>
                <Link href={`/produto/${r.produtoId}`} className="flex gap-3 rounded-[20px] bg-white p-3 text-[#2D2D2D]">
                  {p && (
                    <div className="relative size-[72px] shrink-0 overflow-hidden rounded-[14px] bg-[#F1E4DF]">
                      <Image src={p.imageSrc} alt="" fill sizes="72px" className="object-contain p-1" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-lexend-exa text-[10px] uppercase text-[#A85A5A]">{p?.brand}</p>
                    <b className="block truncate font-syne text-sm">{p?.title}</b>
                    <div className="flex items-center gap-2 pt-0.5">
                      <Stars nota={r.nota} tamanho={12} />
                      <span className="font-lexend-exa text-[9px] text-black/50">{mesAno(r.data)}</span>
                    </div>
                    <p className="line-clamp-2 pt-1 font-lexend-exa text-[10px] text-black/70">{r.texto}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
