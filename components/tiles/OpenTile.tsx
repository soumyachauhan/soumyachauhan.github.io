export function OpenTile({ text }: { text: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <span aria-hidden="true" className="relative mb-4 grid size-4 place-items-center">
        <span className="bg-mint-strong absolute size-4 animate-ping rounded-full opacity-40" />
        <span className="bg-mint-strong size-3 rounded-full" />
      </span>
      <h2 className="max-w-[14ch] text-[24px] leading-[1.15] font-bold tracking-tight">
        {text}
      </h2>
    </div>
  );
}
