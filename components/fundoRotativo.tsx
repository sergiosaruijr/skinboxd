"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Fotos de fundo que trocam sozinhas, com fade suave.
export function FundoRotativo({ imagens, intervalo = 5000, atraso = 0, alt }: { imagens: string[]; intervalo?: number; atraso?: number; alt: string }) {
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const inicio = setTimeout(() => {
      id = setInterval(() => setAtual((i) => (i + 1) % imagens.length), intervalo);
    }, atraso);
    return () => {
      clearTimeout(inicio);
      clearInterval(id);
    };
  }, [imagens.length, intervalo, atraso]);

  return (
    <>
      {imagens.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === atual ? alt : ""}
          fill
          priority={i === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={90}
          className={`object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${i === atual ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  );
}
