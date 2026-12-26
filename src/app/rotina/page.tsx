import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Checkin } from "@/components/Checkin";
import { rotinaExemplo } from "@/lib/data";

export default function RotinaPage() {
  return (
    <main className="pb-[120px]">
      <Header />
      <section className="px-5">
        <h1 className="mt-[19px] font-syne text-[28px] font-semibold text-[#2d2d2df0]">Rotina</h1>
        <Checkin rotina={rotinaExemplo} />
      </section>
      <BottomNav />
    </main>
  );
}
