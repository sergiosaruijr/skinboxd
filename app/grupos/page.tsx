"use client";

import { BottomNav } from "@/components/bottomNav";
import FooterSkinBoxd from "@/components/footer";
import { TopBar } from "@/components/topBar";
import { grupos as gruposExemplo, LIMITE_GRUPOS, percentual, usuarioAtual, usuarios, type Grupo } from "@/lib/data";
import { avisar } from "@/lib/local";
import Link from "next/link";
import { useEffect, useState } from "react";

const CHAVE = "skinboxd:grupos";
const eu = usuarioAtual.id;

export default function GruposPage() {
  const [lista, setLista] = useState<Grupo[]>(gruposExemplo);
  const [atualId, setAtualId] = useState(gruposExemplo[0].id);
  const [gerenciar, setGerenciar] = useState(false);
  const [confirmarSaida, setConfirmarSaida] = useState(false);
  const [criando, setCriando] = useState(false);
  const [nomeNovo, setNomeNovo] = useState("");

  useEffect(() => {
    try {
      const salvos = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- o navegador só pode ser lido depois de montar
      if (salvos) setLista(salvos);
    } catch {}
  }, []);

  function salvar(nova: Grupo[]) {
    setLista(nova);
    localStorage.setItem(CHAVE, JSON.stringify(nova));
  }
  const mudarGrupo = (g: Grupo) => salvar(lista.map((x) => (x.id === g.id ? g : x)));

  const meus = lista.filter((g) => g.membros.some((m) => m.usuarioId === eu));
  const grupo = meus.find((g) => g.id === atualId) ?? meus[0];
  const souAdmin = grupo?.adminId === eu;

  function criar(e: React.FormEvent) {
    e.preventDefault();
    if (!nomeNovo.trim() || meus.length >= LIMITE_GRUPOS) return;
    const novo: Grupo = {
      id: `g-${Date.now()}`,
      nome: nomeNovo.trim(),
      desafio: { titulo: "Primeira semana de constância", dia: 1, total: 7 },
      adminId: eu,
      conviteAtivo: true,
      membros: [{ usuarioId: eu, apelido: usuarioAtual.apelido, feitos: 0, possiveis: 0, sequencia: 0 }],
    };
    salvar([...lista, novo]);
    setAtualId(novo.id);
    setCriando(false);
    setNomeNovo("");
    avisar("Grupo criado", "Agora é só mandar o convite.");
  }

  function sair() {
    if (!grupo) return;
    const resto = grupo.membros.filter((m) => m.usuarioId !== eu);
    // Se o admin sai, o membro mais antigo assume. Se não sobra ninguém, o grupo acaba.
    const nova = resto.length
      ? lista.map((g) => (g.id === grupo.id ? { ...g, membros: resto, adminId: souAdmin ? resto[0].usuarioId : g.adminId } : g))
      : lista.filter((g) => g.id !== grupo.id);
    salvar(nova);
    setConfirmarSaida(false);
    setGerenciar(false);
    avisar("Você saiu do grupo", souAdmin && resto.length ? `${resto[0].apelido} agora é admin.` : undefined);
  }

  async function convidar() {
    if (!grupo?.conviteAtivo) return;
    try {
      await navigator.clipboard.writeText(`${location.origin}/convite/${grupo.id}`);
    } catch {}
    avisar("Link copiado", "Só quem tiver o link consegue entrar.");
  }

  const nomeOuLink = (usuarioId: string, apelido: string) =>
    usuarios.some((u) => u.id === usuarioId) ? <Link href={`/perfil/${usuarioId}`}>{apelido}</Link> : apelido;

  const ranking = grupo ? [...grupo.membros].filter((m) => m.possiveis > 0).sort((a, b) => percentual(b) - percentual(a)) : [];
  const podio = [
    { m: ranking[1], pos: 2, altura: "h-[92px]", cor: "bg-[#A85A5A]" },
    { m: ranking[0], pos: 1, altura: "h-[124px]", cor: "bg-[#CC0003]" },
    { m: ranking[2], pos: 3, altura: "h-[72px]", cor: "bg-[#58C4E2]" },
  ].filter((x) => x.m);

  return (
    <main className="flex min-h-screen flex-col bg-[#2D2D2D] text-white">
      <TopBar claro />

      {/* Seus grupos */}
      <div className="flex gap-2 overflow-x-auto px-5 pt-4 [scrollbar-width:none]">
        {meus.map((g) => (
          <button
            key={g.id}
            onClick={() => { setAtualId(g.id); setGerenciar(false); }}
            className={`shrink-0 rounded-full px-4 py-2 font-lexend-exa text-xs font-medium ${g.id === grupo?.id ? "bg-white text-[#2D2D2D]" : "bg-white/10 text-white/80"}`}
          >
            {g.nome}
          </button>
        ))}
        <button
          onClick={() => setCriando(true)}
          disabled={meus.length >= LIMITE_GRUPOS}
          className="shrink-0 rounded-full border border-dashed border-white/40 px-4 py-2 font-lexend-exa text-xs text-white/80 disabled:opacity-40"
        >
          + Novo grupo
        </button>
      </div>
      <p className="px-5 pt-2 font-lexend-exa text-[10px] text-white/45">{meus.length} de {LIMITE_GRUPOS} grupos · seu check-in vale em todos</p>

      {!grupo ? (
        <p className="px-5 pt-10 text-center font-lexend-exa text-sm text-white/60">Você ainda não está em nenhum grupo.</p>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3 px-5 pt-4">
            <div>
              <h1 className="font-syne text-[28px] font-bold leading-tight">{grupo.nome}</h1>
              <p className="font-lexend-exa text-[10px] text-white/55">
                {grupo.membros.length} pessoas · admin: {souAdmin ? "você" : grupo.membros.find((m) => m.usuarioId === grupo.adminId)?.apelido}
              </p>
            </div>
            <button onClick={() => setGerenciar((v) => !v)} className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 font-lexend-exa text-[11px]">
              {gerenciar ? "Fechar" : souAdmin ? "Gerenciar" : "Opções"}
            </button>
          </div>

          {gerenciar ? (
            <section className="mx-5 mt-4 rounded-[24px] bg-white/[0.07] p-4">
              <h2 className="font-syne text-base font-bold">Membros</h2>
              <ul className="flex flex-col gap-2 pt-3">
                {grupo.membros.map((m, i) => (
                  <li key={m.usuarioId} className="flex items-center gap-3">
                    <span className="size-9 rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
                    <span className="flex-1 font-lexend-exa text-[13px]">
                      {m.usuarioId === eu ? "Você" : m.apelido}
                      {m.usuarioId === grupo.adminId && <span className="ml-2 rounded-full bg-[#CC0003] px-2 py-0.5 text-[9px]">admin</span>}
                      {i === 0 && m.usuarioId !== grupo.adminId && <span className="ml-2 text-[9px] text-white/40">mais antigo</span>}
                    </span>
                    {souAdmin && m.usuarioId !== eu && (
                      <>
                        <button onClick={() => { mudarGrupo({ ...grupo, adminId: m.usuarioId }); avisar("Administração passada", `${m.apelido} agora é admin.`); }} className="rounded-full bg-white/10 px-2.5 py-1 font-lexend-exa text-[10px]">
                          Tornar admin
                        </button>
                        <button onClick={() => mudarGrupo({ ...grupo, membros: grupo.membros.filter((x) => x.usuarioId !== m.usuarioId) })} aria-label={`Remover ${m.apelido}`} className="size-7 rounded-full bg-[#CC0003]/20 text-[#FF6B6E]">×</button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              {souAdmin && (
                <label className="mt-4 flex items-center justify-between rounded-[16px] bg-white/5 px-3 py-3 font-lexend-exa text-[12px]">
                  Link de convite ativo
                  <input type="checkbox" checked={grupo.conviteAtivo} onChange={(e) => mudarGrupo({ ...grupo, conviteAtivo: e.target.checked })} className="size-5 accent-[#CC0003]" />
                </label>
              )}
              <button onClick={() => setConfirmarSaida(true)} className="mt-4 w-full rounded-[16px] border border-[#FF6B6E]/40 py-3 font-lexend-exa text-[13px] font-semibold text-[#FF6B6E]">
                Sair do grupo
              </button>
            </section>
          ) : (
            <>
              <section className="relative mx-5 mt-4 overflow-hidden rounded-[26px] bg-[linear-gradient(120deg,#CC0003,#A85A5A)] p-5">
                <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10" />
                <p className="font-lexend-exa text-[10px] uppercase tracking-widest text-white/75">Desafio</p>
                <h2 className="pt-1 font-syne text-xl font-bold">{grupo.desafio.titulo}</h2>
                <div className="mt-4 h-2.5 rounded-full bg-white/25">
                  <div className="h-full rounded-full bg-white" style={{ width: `${(grupo.desafio.dia / grupo.desafio.total) * 100}%` }} />
                </div>
                <p className="pt-2 font-lexend-exa text-[11px] text-white/85">Dia {grupo.desafio.dia} de {grupo.desafio.total}</p>
              </section>

              <section className="px-5 pt-7">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-syne text-lg font-bold">Ranking da semana</h2>
                  <span className="font-lexend-exa text-[10px] text-white/50">% da rotina, com foto</span>
                </div>
                {ranking.length === 0 ? (
                  <p className="pt-4 font-lexend-exa text-xs text-white/60">O ranking começa no primeiro check-in com foto.</p>
                ) : (
                  <div className="flex items-end justify-center gap-3 pt-5">
                    {podio.map(({ m, pos, altura, cor }) => (
                      <div key={m!.usuarioId} className="flex w-[96px] flex-col items-center">
                        <div className={`rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C] ${pos === 1 ? "size-16 border-[3px] border-[#CC0003]" : "size-12"}`} />
                        <span className="pt-1.5 font-lexend-exa text-[11px]">{nomeOuLink(m!.usuarioId, m!.apelido)}</span>
                        <span className="font-lexend-exa text-[10px] text-white/60">{percentual(m!)}%</span>
                        <div className={`mt-2 flex w-full items-start justify-center rounded-t-[16px] pt-2 font-syne text-2xl font-extrabold ${altura} ${cor}`}>{pos}</div>
                      </div>
                    ))}
                  </div>
                )}
                <ul className="mt-4 flex flex-col gap-2">
                  {ranking.slice(3).map((m, i) => (
                    <li key={m.usuarioId} className={`flex items-center gap-3 rounded-[18px] px-4 py-3 ${m.usuarioId === eu ? "bg-white text-[#2D2D2D]" : "bg-white/[0.07]"}`}>
                      <span className="w-5 font-lexend-exa text-sm opacity-60">{i + 4}</span>
                      <span className="size-9 rounded-full bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C]" />
                      <span className="flex-1 font-lexend-exa text-[13px]">{nomeOuLink(m.usuarioId, m.apelido)}</span>
                      <span className="font-lexend-exa text-[11px] opacity-60">{m.sequencia}d</span>
                      <b className="w-11 text-right font-lexend-exa text-sm">{percentual(m)}%</b>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="px-5 pt-6">
                <button
                  onClick={convidar}
                  disabled={!grupo.conviteAtivo}
                  className="h-[56px] w-full rounded-[20px] bg-[#A6E7F9] font-lexend-exa text-base font-bold text-[#2D2D2D] shadow-[0_8px_20px_#A6E7F944] transition-transform active:scale-[0.98] disabled:opacity-40"
                >
                  {grupo.conviteAtivo ? "Convidar alguém" : "Convite desativado pelo admin"}
                </button>
                <p className="pt-2 text-center font-lexend-exa text-[10px] text-white/50">Grupos são só por convite. Ninguém te encontra por busca.</p>
              </div>
            </>
          )}
        </>
      )}

      {/* Criar grupo */}
      {criando && (
        <div className="fixed inset-0 z-50 flex items-end" role="dialog" aria-label="Novo grupo">
          <button aria-label="Fechar" onClick={() => setCriando(false)} className="absolute inset-0 bg-black/50" />
          <form onSubmit={criar} className="relative w-full rounded-t-[28px] bg-[#2D2D2D] px-6 pb-10 pt-6">
            <h2 className="font-syne text-xl font-bold">Novo grupo</h2>
            <p className="pt-1 font-lexend-exa text-[11px] text-white/60">Você será o admin e decide quem entra.</p>
            <input autoFocus value={nomeNovo} onChange={(e) => setNomeNovo(e.target.value)} placeholder="Nome do grupo" className="mt-4 w-full rounded-[16px] border border-white/20 bg-white/10 px-4 py-3 font-lexend-exa text-sm outline-none" />
            <button className="mt-4 h-12 w-full rounded-[16px] bg-white font-lexend-exa text-sm font-bold text-[#2D2D2D]">Criar grupo</button>
          </form>
        </div>
      )}

      {/* Confirmar saída */}
      {confirmarSaida && grupo && (
        <div className="fixed inset-0 z-50 flex items-end" role="dialog" aria-label="Sair do grupo">
          <button aria-label="Fechar" onClick={() => setConfirmarSaida(false)} className="absolute inset-0 bg-black/50" />
          <div className="relative w-full rounded-t-[28px] bg-[#2D2D2D] px-6 pb-10 pt-6">
            <h2 className="font-syne text-xl font-bold">Sair de {grupo.nome}?</h2>
            <p className="pt-1 font-lexend-exa text-[11px] text-white/60">
              {souAdmin && grupo.membros.length > 1
                ? `Você é admin. ${grupo.membros.find((m) => m.usuarioId !== eu)?.apelido} (mais antigo) vai assumir.`
                : "Você pode voltar se alguém te convidar de novo."}
            </p>
            <button onClick={sair} className="mt-5 h-12 w-full rounded-[16px] bg-[#CC0003] font-lexend-exa text-sm font-bold">Sair do grupo</button>
            <button onClick={() => setConfirmarSaida(false)} className="mt-2 h-12 w-full font-lexend-exa text-sm text-white/70">Cancelar</button>
          </div>
        </div>
      )}

      <div className="h-28" />
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
