export function SkinTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[13px] min-w-[76px] items-center justify-center rounded-[20px] bg-tag px-[10px] font-lexend-exa text-[8px] font-medium text-white">
      {children}
    </span>
  );
}
