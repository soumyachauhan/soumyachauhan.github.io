import { HeroGraph } from '@/components/graphics/HeroGraph';

export function GraphTile({ caption }: { caption: string }) {
  return (
    <>
      <HeroGraph />
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end text-center">
        <p className="text-brand text-[28px] leading-tight font-bold tracking-tight">
          {caption}
        </p>
      </div>
    </>
  );
}
