import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne, Lexend_Exa } from "next/font/google";
import "./globals.css";
import { Avisos } from "@/components/avisos";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const lexendExa = Lexend_Exa({
  subsets: ["latin"],
  variable: "--font-lexend-exa",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SkinBoxd",
  description: "Resenhas de maquiagem e skincare com o contexto da sua pele.",
  appleWebApp: { capable: true, title: "SkinBoxd", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { themeColor: "#2D2D2D" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${lexendExa.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        {children}
        <Avisos />
      </body>
    </html>
  );
}
