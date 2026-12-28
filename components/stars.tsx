interface StarsProps {
  nota: number;
  tamanho?: number;
  cor?: string;
  quantidade?: number;
}

// Estrelas desenhadas em SVG, no mesmo formato das do Figma.
export function Stars({ nota, tamanho = 15, cor = "#58C4E2", quantidade = 5 }: StarsProps) {
  return (
    <span className="inline-flex gap-px" aria-label={`${nota.toFixed(1)} de 5 estrelas`}>
      {Array.from({ length: quantidade }, (_, k) => k + 1).map((i) => (
        <svg key={i} width={tamanho} height={tamanho} viewBox="0 0 15 14" aria-hidden>
          <path
            d="M7.37 0 9.11 5.18h5.63l-4.55 3.2 1.74 5.19-4.56-3.2-4.55 3.2 1.74-5.19L0 5.18h5.63L7.37 0Z"
            fill={i <= Math.round(nota) ? cor : "none"}
            stroke={i <= Math.round(nota) ? "none" : "#7C7C7C"}
            strokeWidth={0.8}
          />
        </svg>
      ))}
    </span>
  );
}
