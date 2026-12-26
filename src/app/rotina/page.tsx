import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";

// Tela ainda não desenhada no Figma.
export default function Page() {
  return (
    <main className="pb-[120px]">
      <Header />
      <section className="px-5 pt-8">
        <h1 className="font-syne text-[28px] font-semibold text-[#2d2d2df0]">Rotina</h1>
        <p className="mt-3 font-syne text-[15px] text-black/70">Sua rotina de manhã e de noite, com o check-in do dia, entra aqui.</p>
        <p className="mt-1 font-syne text-[13px] text-black/50">Em construção.</p>
      </section>
      <BottomNav />
    </main>
  );
}
