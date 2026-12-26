import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { ConvidarBotao } from "@/components/ConvidarBotao";
import { grupos } from "@/lib/data";

export default function GruposPage() {
  return (
    <main className="pb-[120px]">
      <Header />
      <section className="px-5">
        <h1 className="mt-[19px] font-syne text-[28px] font-semibold text-[#2d2d2df0]">Grupos</h1>
        <p className="mt-1 font-syne text-[13px] text-black/60">Só entra quem recebe o convite. Não existe busca de perfis.</p>
        {grupos.map((g) => {
          const ranking = [...g.membros].sort((a, b) => b.feitos / b.possiveis - a.feitos / a.possiveis);
          return (
            <div key={g.id} className="mt-5 rounded-[15px] bg-card p-4 shadow-[0_4px_10px_#00000026]">
              <div className="flex items-center justify-between">
                <h2 className="font-lexend-exa text-[16px] font-medium text-black">{g.nome}</h2>
                <span className="font-lexend-exa text-[10px] text-black/50">semana atual</span>
              </div>
              <ol className="mt-4 space-y-3">
                {ranking.map((m, i) => {
                  const pct = Math.round((m.feitos / m.possiveis) * 100);
                  return (
                    <li key={m.usuarioId}>
                      <div className="flex items-center gap-3">
                        <span className={`w-5 font-lexend-exa text-[16px] font-bold ${i === 0 ? "text-vermelho" : "text-black/50"}`}>{i + 1}</span>
                        <span className="size-7 rounded-full bg-avatar" />
                        <span className="flex-1 font-lexend-exa text-[13px] font-medium text-black">{m.apelido}</span>
                        <span className="font-lexend-exa text-[11px] text-black/60">{m.sequencia} dias</span>
                        <span className="w-12 text-right font-lexend-exa text-[13px] font-bold text-black">{pct}%</span>
                      </div>
                      <div className="ml-8 mt-1 h-1.5 rounded bg-black/10">
                        <div className="h-full rounded bg-vermelho" style={{ width: `${pct}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 font-syne text-[11px] text-black/50">Ranking pelo percentual da rotina cumprida na semana.</p>
            </div>
          );
        })}
        <ConvidarBotao />
        <button className="mt-3 w-full rounded-[10px] border border-black/20 py-2 font-syne text-[14px] text-black/60">Criar novo grupo</button>
      </section>
      <BottomNav />
    </main>
  );
}
