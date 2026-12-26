import { BottomNav } from "@/components/bottomNav";
import FooterSkinBoxd from "@/components/footer";
import { ConvidarBotao } from "@/components/convidarBotao";
import { TopBar } from "@/components/topBar";
import { grupos, percentual, usuarioAtual, usuarios } from "@/lib/data";
import Link from "next/link";

export default function GruposPage() {
  const grupo = grupos[0];
  const ranking = [...grupo.membros].sort((a, b) => percentual(b) - percentual(a));
  const [primeiro, segundo, terceiro] = ranking;
  const progresso = (grupo.desafio.dia / grupo.desafio.total) * 100;

  // Pódio: 2º à esquerda, 1º no meio (mais alto), 3º à direita.
  const podio = [
    { m: segundo, pos: 2, altura: "h-[92px]", cor: "bg-[#A85A5A]" },
    { m: primeiro, pos: 1, altura: "h-[124px]", cor: "bg-[#CC0003]" },
    { m: terceiro, pos: 3, altura: "h-[72px]", cor: "bg-[#58C4E2]" },
  ];

  const nomeOuLink = (usuarioId: string, apelido: string) =>
    usuarios.some((u) => u.id === usuarioId) ? <Link href={`/perfil/${usuarioId}`}>{apelido}</Link> : apelido;

  return (
    <main className="min-h-screen bg-[#2D2D2D] flex flex-col text-white">
      <TopBar claro />

      <div className="px-5 pt-6">
        <p className="font-lexend-exa text-[11px] text-white/60">Seu grupo</p>
        <h1 className="font-syne text-[28px] font-bold leading-tight">{grupo.nome}</h1>
      </div>

      {/* Desafio do grupo */}
      <section className="relative mx-5 mt-4 overflow-hidden rounded-[26px] bg-[linear-gradient(120deg,#CC0003,#A85A5A)] p-5">
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10" />
        <p className="font-lexend-exa text-[10px] uppercase tracking-widest text-white/75">Desafio</p>
        <h2 className="pt-1 font-syne text-xl font-bold">{grupo.desafio.titulo}</h2>
        <div className="mt-4 h-2.5 rounded-full bg-white/25">
          <div className="h-full rounded-full bg-white" style={{ width: `${progresso}%` }} />
        </div>
        <p className="pt-2 font-lexend-exa text-[11px] text-white/85">Dia {grupo.desafio.dia} de {grupo.desafio.total}</p>
      </section>

      {/* Pódio da semana */}
      <section className="px-5 pt-7">
        <div className="flex items-baseline justify-between">
          <h2 className="font-syne text-lg font-bold">Ranking da semana</h2>
          <span className="font-lexend-exa text-[10px] text-white/50">% da rotina cumprida</span>
        </div>
        <div className="flex items-end justify-center gap-3 pt-5">
          {podio.map(({ m, pos, altura, cor }) => (
            <div key={m.usuarioId} className="flex w-[96px] flex-col items-center">
              <div className={`rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C] ${pos === 1 ? "size-16 border-[3px] border-[#CC0003]" : "size-12"}`} />
              <span className="pt-1.5 font-lexend-exa text-[11px]">{nomeOuLink(m.usuarioId, m.apelido)}</span>
              <span className="font-lexend-exa text-[10px] text-white/60">{percentual(m)}%</span>
              <div className={`mt-2 flex w-full items-start justify-center rounded-t-[16px] pt-2 font-syne text-2xl font-extrabold ${altura} ${cor}`}>{pos}</div>
            </div>
          ))}
        </div>

        <ul className="mt-4 flex flex-col gap-2">
          {ranking.slice(3).map((m, i) => (
            <li key={m.usuarioId} className={`flex items-center gap-3 rounded-[18px] px-4 py-3 ${m.usuarioId === usuarioAtual.id ? "bg-white text-[#2D2D2D]" : "bg-white/[0.07]"}`}>
              <span className="w-5 font-lexend-exa text-sm text-current/60">{i + 4}</span>
              <span className="size-9 rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
              <span className="flex-1 font-lexend-exa text-[13px]">{nomeOuLink(m.usuarioId, m.apelido)}</span>
              <span className="font-lexend-exa text-[11px] opacity-60">{m.sequencia}d</span>
              <b className="w-11 text-right font-lexend-exa text-sm">{percentual(m)}%</b>
            </li>
          ))}
        </ul>
      </section>

      <div className="px-5 pt-6">
        <ConvidarBotao />
        <p className="pt-2 text-center font-lexend-exa text-[10px] text-white/50">Grupos são só por convite. Ninguém te encontra por busca.</p>
      </div>
      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
