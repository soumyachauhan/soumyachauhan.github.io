export function StackTile({ word, label }: { word: string; label: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="text-[clamp(28px,13cqw,44px)] leading-none font-bold tracking-tight">
        {word}
      </p>
      <p className="tile-eyebrow mt-4">{label}</p>
    </div>
  );
}
