export function CurrentTile({ eyebrow, text }: { eyebrow: string; text: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="tile-eyebrow flex items-center gap-2">
        <span
          aria-hidden="true"
          className="bg-mint-strong size-2 animate-pulse rounded-full"
        />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-[26px] leading-[1.15] font-bold tracking-tight">{text}</h2>
    </div>
  );
}
