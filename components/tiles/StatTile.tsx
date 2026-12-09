export function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p
        className="text-[104px] leading-none font-bold tracking-tight tabular-nums"
        aria-label={`${value} ${label}`}
      >
        {String(value).padStart(2, '0')}
      </p>
      <p className="tile-label mt-3">{label}</p>
    </div>
  );
}
