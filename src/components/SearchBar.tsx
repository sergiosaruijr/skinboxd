import Image from "next/image";

export function SearchBar() {
  return (
    <form action="/busca" className="relative mt-3">
      <Image src="/figma/magnifier.svg" alt="" width={16} height={16} className="absolute left-[21px] top-[7px]" />
      <input
        name="q"
        placeholder="pesquisar produto..."
        className="h-[30px] w-full rounded-[20px] border border-borda-busca bg-[#ff00001a] pl-[46px] font-syne text-[16px] font-medium text-black outline-none placeholder:text-black/40"
      />
    </form>
  );
}
