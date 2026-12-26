"use client";

import { useState } from "react";

// Por enquanto só copia um link de exemplo; com o banco, gera um convite de verdade.
export function ConvidarBotao() {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(`${location.origin}/convite/pele-mista`);
        } catch {}
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      }}
      className="h-[56px] w-full rounded-[20px] bg-[#A6E7F9] font-lexend-exa text-base font-bold text-[#2D2D2D] shadow-[0_8px_20px_#A6E7F944] transition-transform active:scale-[0.98]"
    >
      {copiado ? "Link copiado!" : "Convidar alguém"}
    </button>
  );
}
