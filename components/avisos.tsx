"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Aviso = { titulo: string; texto?: string };

// Pop-up de confirmação (check-in feito, resenha publicada, perfil salvo...).
export function Avisos() {
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const path = usePathname();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const mostrar = () => {
      const bruto = sessionStorage.getItem("skinboxd-aviso");
      if (!bruto) return;
      sessionStorage.removeItem("skinboxd-aviso");
      setAviso(JSON.parse(bruto));
      clearTimeout(timer);
      timer = setTimeout(() => setAviso(null), 2600);
    };
    mostrar();
    window.addEventListener("skinboxd:aviso", mostrar);
    return () => {
      window.removeEventListener("skinboxd:aviso", mostrar);
      clearTimeout(timer);
    };
  }, [path]);

  if (!aviso) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center px-8" role="status">
      <div className="aviso-entrada flex w-full max-w-xs flex-col items-center rounded-[28px] bg-[#2D2D2D] px-6 py-7 text-center text-white shadow-[0_20px_50px_#00000070]">
        <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#CC0003] to-[#A85A5A] text-3xl shadow-[0_8px_20px_#CC000366]">✓</span>
        <p className="pt-4 font-syne text-xl font-bold">{aviso.titulo}</p>
        {aviso.texto && <p className="pt-1 font-lexend-exa text-[11px] text-white/70">{aviso.texto}</p>}
      </div>
    </div>
  );
}
