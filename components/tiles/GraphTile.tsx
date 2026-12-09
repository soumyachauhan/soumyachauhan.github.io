export function GraphTile({ caption }: { caption: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-end text-center">
      <p className="text-brand text-[28px] leading-tight font-bold tracking-tight">
        {caption}
      </p>
    </div>
  );
}
