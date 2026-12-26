"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CATEGORIAS = [
  { href: "/home", rotulo: "Início" },
  { href: "/makeup", rotulo: "Maquiagem" },
  { href: "/skincare", rotulo: "Skincare" },
  { href: "/hair", rotulo: "Cabelo" },
  { href: "/perfume", rotulo: "Perfume" },
  { href: "/rotina", rotulo: "Minha rotina" },
  { href: "/grupos", rotulo: "Grupos" },
];

// Sem login de verdade ainda: "Sair" limpa o que foi salvo no navegador e volta para a entrada.
export function sair(router: ReturnType<typeof useRouter>) {
  Object.keys(localStorage)
    .filter((k) => k.startsWith("skinboxd:"))
    .forEach((k) => localStorage.removeItem(k));
  router.push("/");
}

/**
 * Cabeçalho de todas as telas internas.
 * - voltar: troca o menu por uma seta que volta para onde a pessoa estava.
 * - claro: textos brancos, para telas com fundo escuro ou capa colorida.
 */
export function TopBar({ claro = false, voltar = false }: { claro?: boolean; voltar?: boolean }) {
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [conta, setConta] = useState(false);
  const cor = claro ? "text-white" : "text-[#2D2D2D]";

  useEffect(() => {
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && (setMenu(false), setConta(false));
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  return (
    <header className={`relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-3 pt-14 md:pb-5 md:pt-8 ${cor}`}>
      {voltar ? (
        <button onClick={() => router.back()} aria-label="Voltar" className="flex size-11 md:size-12 items-center justify-center rounded-full bg-black/10 backdrop-blur">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      ) : (
        <button onClick={() => setMenu(true)} aria-label="Abrir menu" className="flex size-11 flex-col items-start justify-center gap-[5px]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[3px] w-[26px] rounded bg-current" />
          ))}
        </button>
      )}

      <Link href="/home" className="font-syne text-[22px] font-extrabold uppercase tracking-wide md:text-[30px]">
        SkinBoxd
      </Link>

      {/* Foto redonda: abre o menu da conta */}
      <div className="relative">
        <button
          onClick={() => setConta((v) => !v)}
          aria-label="Minha conta"
          aria-expanded={conta}
          className="size-11 md:size-12 rounded-full border-2 border-white bg-gradient-to-br from-[#A85A5A] to-[#3B2C2C] shadow-md"
        />
        {conta && (
          <>
            <button aria-label="Fechar" className="fixed inset-0 cursor-default" onClick={() => setConta(false)} />
            <div className="absolute right-0 top-14 w-56 overflow-hidden rounded-[18px] bg-white text-[#2D2D2D] shadow-[0_12px_30px_#00000040]">
              <div className="border-b border-black/10 px-4 py-3">
                <p className="font-syne text-sm font-bold">Sergio S.</p>
                <p className="font-lexend-exa text-[10px] text-black/50">Pele mista · Sensível</p>
              </div>
              <Link href="/perfil/sergio" className="block px-4 py-3 font-lexend-exa text-[13px] hover:bg-black/5">Meu perfil</Link>
              <Link href="/rotina" className="block px-4 py-3 font-lexend-exa text-[13px] hover:bg-black/5">Minha rotina</Link>
              <button onClick={() => sair(router)} className="block w-full px-4 py-3 text-left font-lexend-exa text-[13px] font-semibold text-[#CC0003] hover:bg-[#CC0003]/5">
                Sair
              </button>
            </div>
          </>
        )}
      </div>

      {/* Menu lateral */}
      <div className={`fixed inset-0 z-40 transition ${menu ? "visible" : "invisible"}`}>
        <button aria-label="Fechar menu" onClick={() => setMenu(false)} className={`absolute inset-0 bg-black/50 transition-opacity ${menu ? "opacity-100" : "opacity-0"}`} />
        <nav className={`absolute inset-y-0 left-0 flex w-72 flex-col bg-[#2D2D2D] px-6 pt-14 text-white transition-transform duration-300 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <span className="font-syne text-2xl font-extrabold text-[#CC0003]">SKINBOXD</span>
          <ul className="flex flex-col gap-1 pt-8">
            {CATEGORIAS.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={() => setMenu(false)} className="block rounded-xl px-3 py-3 font-syne text-lg font-semibold hover:bg-white/10">
                  {c.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <button onClick={() => sair(router)} className="mb-10 mt-auto rounded-xl border border-white/20 py-3 font-lexend-exa text-sm font-semibold text-[#FF6B6E]">
            Sair da conta
          </button>
        </nav>
      </div>
    </header>
  );
}
