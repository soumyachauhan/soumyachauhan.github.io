/**
 * Verifies the explicit tile placements: every cell filled once, no overlaps, no holes.
 * Run with `npm run check:grid`.
 */
import { tiles } from '../content/site.ts';
import type { Tile } from '../content/site.ts';

const spans: Record<Tile['size'], [number, number]> = {
  '1x1': [1, 1],
  '2x1': [2, 1],
  '1x2': [1, 2],
  '2x2': [2, 2],
};

function check(
  name: string,
  cols: number,
  get: (t: Tile) => [number, number, number, number],
) {
  const taken = new Map<string, string>();
  let maxRow = 0;
  const errors: string[] = [];
  for (const t of tiles) {
    const [col, row, cs, rs] = get(t);
    if (col < 1 || col + cs - 1 > cols)
      errors.push(`${t.id}: leaves the grid horizontally`);
    for (let r = row; r < row + rs; r++) {
      for (let c = col; c < col + cs; c++) {
        const key = `${c},${r}`;
        const other = taken.get(key);
        if (other) errors.push(`${t.id} overlaps ${other} at col ${c}, row ${r}`);
        taken.set(key, t.id);
      }
    }
    maxRow = Math.max(maxRow, row + rs - 1);
  }
  for (let r = 1; r <= maxRow; r++)
    for (let c = 1; c <= cols; c++)
      if (!taken.has(`${c},${r}`)) errors.push(`hole at col ${c}, row ${r}`);
  console.log(`${name}: ${errors.length ? 'FAIL' : 'ok'} (${maxRow} rows)`);
  errors.forEach((e) => console.log('  ' + e));
  return errors.length;
}

const failures =
  check('lg (4 cols)', 4, (t) => [t.place.lg.col, t.place.lg.row, ...spans[t.size]]) +
  check('md (2 cols)', 2, (t) => [
    t.place.md.col,
    t.place.md.row,
    Math.min(2, spans[t.size][0]),
    spans[t.size][1],
  ]) +
  check('sm (1 col)', 1, (t) => [1, t.place.sm.row, 1, spans[t.size][1]]);

process.exit(failures ? 1 : 0);
