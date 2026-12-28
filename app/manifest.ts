import type { MetadataRoute } from "next";

// Permite "Adicionar à tela inicial" no celular e abrir como app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SkinBoxd",
    short_name: "SkinBoxd",
    description: "Resenhas de maquiagem e skincare com o contexto da sua pele.",
    start_url: "/home",
    display: "standalone",
    background_color: "#2D2D2D",
    theme_color: "#2D2D2D",
    lang: "pt-BR",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
