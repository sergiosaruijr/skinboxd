"use client";

import { useState } from "react";

export function ConvidarBotao() {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      onClick={async () => {
        // Link de exemplo; o convite real será gerado pelo servidor.
        await navigator.clipboard?.writeText(`${location.origin}/convite/exemplo`).catch(() => {});
        setCopiado(true);
      }}
      className="mt-5 h-[46px] w-full rounded-[10px] bg-vermelho-escuro font-syne text-[16px] font-medium text-white"
    >
      {copiado ? "Link copiado!" : "Convidar para o grupo"}
    </button>
  );
}
