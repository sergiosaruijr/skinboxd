export function SkinTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-[#A85A5A] px-3 py-0.5 font-lexend-exa text-[10px] font-medium text-white">
      {children}
    </span>
  );
}
