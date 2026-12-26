import type { Metadata, Viewport } from "next";
import { Syne, Lexend_Exa, Lexend_Giga, Montserrat, Martel_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["500", "600", "800"], variable: "--font-syne-var" });
const lexendExa = Lexend_Exa({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-lexend-exa-var" });
const lexendGiga = Lexend_Giga({ subsets: ["latin"], weight: ["600"], variable: "--font-lexend-giga-var" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600"], variable: "--font-montserrat-var" });
const martel = Martel_Sans({ subsets: ["latin"], weight: ["700"], variable: "--font-martel-var" });

export const metadata: Metadata = {
  title: "SkinBoxd",
  description: "Resenhas honestas de maquiagem e skincare, com o contexto da sua pele.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#2d2d2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${syne.variable} ${lexendExa.variable} ${lexendGiga.variable} ${montserrat.variable} ${martel.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg">
        {/* Mobile primeiro: no desktop as telas aparecem centralizadas na largura do Figma (440px). */}
        <div className="relative mx-auto min-h-dvh w-full max-w-[440px] overflow-hidden bg-white/85">{children}</div>
      </body>
    </html>
  );
}
