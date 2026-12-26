// import { Card } from "@/components/card";

import { CategoryCard } from "@/components/categoryCard";
import FooterSkinBoxd from "@/components/footer";
import { BottomNav } from "@/components/bottomNav";
import { TopBar } from "@/components/topBar";

const CATEGORIES = [
  {
    id: "maq",
    title: "Maquiagem",
    imageSrc: "/image/teste-bg7.png",
    altText: "Categoria Maquiagem",
    urlPage: "/makeup",
  },
  {
    id: "skin",
    title: "Skincare",
    imageSrc: "/image/teste-bg11.png",
    altText: "Categoria Skincare",
    urlPage: "/skincare",
  },
  {
    id: "cab",
    title: "Cabelo",
    imageSrc: "/image/cabelo-teste.jpeg",
    altText: "Categoria Cabelo",
    urlPage: "/hair",
  },
  {
    id: "perf",
    title: "Perfume",
    imageSrc: "/image/perfume.jpeg",
    altText: "Categoria Perfume",
    urlPage: "/perfume",
  },
  {
    id: "rot",
    title: "Minha rotina",
    imageSrc: "/image/rotina.png",
    altText: "Minha rotina",
    urlPage: "/rotina",
  },
];

export default function HomePage() {
  return (
    <main className="bg-white/85 w-full min-h-screen flex flex-col">
      <TopBar />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-2 gap-y-4 pl-4.5 pr-4.5 pt-7 pb-28 md:grid-cols-4 md:gap-4 md:pb-14">
        {CATEGORIES.map((category, index) => {
          const isLast = index === CATEGORIES.length - 1;
          return (
            <CategoryCard
              key={category.id}
              title={category.title}
              imageSrc={category.imageSrc}
              altText={category.altText}
              sizeClassName={
                isLast ? "col-span-2 aspect-[2/1] h-44 md:col-span-4 md:aspect-auto md:h-56" : "aspect-[3/4] md:aspect-[4/5]"
              }
              urlPage={category.urlPage}
            />
          );
        })}
      </div>
      <FooterSkinBoxd />
      <BottomNav />
    </main>
  );
}
