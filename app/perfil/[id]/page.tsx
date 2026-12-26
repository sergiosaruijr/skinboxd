import { BottomNav } from "@/components/bottomNav";
import FooterSkinBoxd from "@/components/footer";
import { NumeroResenhas, ResenhasPerfil } from "@/components/resenhasPerfil";
import { SkinTags } from "@/components/skinTags";
import { TopBar } from "@/components/topBar";
import { grupos, usuarioAtual, usuarios } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return usuarios.map((u) => ({ id: u.id }));
}

export default async function PerfilPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) notFound();

  const souEu = usuario.id === usuarioAtual.id;
  const sequencia = grupos.flatMap((g) => g.membros).find((m) => m.usuarioId === usuario.id)?.sequencia ?? 0;
  const stats = [
    { valor: <NumeroResenhas usuarioId={usuario.id} />, rotulo: "Resenhas" },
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

        <div className="mt-6 flex w-full rounded-[22px] bg-white/[0.07] py-4">
          {stats.map((s, i) => (
            <div key={s.rotulo} className={`flex flex-1 flex-col items-center ${i > 0 ? "border-l border-white/10" : ""}`}>
              <b className="font-lexend-exa text-[22px]">{s.valor}</b>
              <span className="font-lexend-exa text-[10px] text-white/60">{s.rotulo}</span>
            </div>
          ))}
        </div>

        {souEu ? (
          <Link href="/cadastro?editar=1" className="mt-4 w-full rounded-[18px] border border-white/20 py-3 font-lexend-exa text-sm font-semibold">Editar perfil de pele</Link>
        ) : (
          <button className="mt-4 w-full rounded-[18px] bg-gradient-to-r from-[#CC0003] to-[#AF0003] py-3 font-lexend-exa text-sm font-semibold shadow-[0_8px_20px_#CC000340]">
            Convidar para um grupo
          </button>
        )}

        <h2 className="self-start pt-7 font-syne text-lg font-bold">Perfil de pele</h2>
        <div className="w-full pt-3">
          <SkinTags usuarioId={usuario.id} pele={usuario.pele} completo escuro />
        </div>
      </section>

      <section className="px-6 pt-8">
        <div className="flex gap-6 border-b border-white/10 font-syne text-[15px] font-semibold">
          <span className="border-b-[3px] border-[#CC0003] pb-2">Resenhas</span>
          <span className="pb-2 text-white/40">Rotina</span>
          <span className="pb-2 text-white/40">Evolução</span>
        </div>

        <ResenhasPerfil usuarioId={usuario.id} />
      </section>
      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
