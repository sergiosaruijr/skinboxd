"use client";

// Tudo que hoje fica salvo no navegador (até o Supabase entrar).
// As chaves começam com "skinboxd:" para o "Sair" conseguir limpar.
import { useEffect, useState } from "react";
import { usuarioAtual, type PerfilPele, type Resenha } from "./data";

const CHAVE_PERFIL = "skinboxd:perfil";

export function lerPerfilSalvo(): PerfilPele | null {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_PERFIL) ?? "null");
  } catch {
    return null;
  }
}
export function salvarPerfil(p: PerfilPele) {
  localStorage.setItem(CHAVE_PERFIL, JSON.stringify(p));
}

/** Perfil de pele de alguém: para a pessoa logada, usa o que ela salvou no cadastro. */
export function usePele(usuarioId: string, inicial: PerfilPele) {
  const [pele, setPele] = useState(inicial);
  useEffect(() => {
    if (usuarioId !== usuarioAtual.id) return;
    const salvo = lerPerfilSalvo();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o navegador só pode ser lido depois de montar
    if (salvo) setPele(salvo);
  }, [usuarioId]);
  return pele;
}

/** Resenhas que a pessoa logada publicou, em todos os produtos. */
export function lerMinhasResenhas(): Resenha[] {
  return Object.keys(localStorage)
    .filter((k) => k.startsWith("skinboxd:resenhas:"))
    .flatMap((k) => {
      try {
        return JSON.parse(localStorage.getItem(k) ?? "[]") as Resenha[];
      } catch {
        return [];
      }
    });
}

/** Aviso rápido (pop-up) que sobrevive a uma troca de página. */
export function avisar(titulo: string, texto?: string) {
  sessionStorage.setItem("skinboxd-aviso", JSON.stringify({ titulo, texto }));
  window.dispatchEvent(new Event("skinboxd:aviso"));
}
