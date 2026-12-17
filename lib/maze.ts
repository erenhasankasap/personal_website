// MAZE_1_DATA from C_CODES_HOMEWORK/SpecificToProblem.c, without its wall border.
export const grid = [
  '00000000000000000000',
  '11011111110111111011',
  '00000000000000000000',
  '01111111111110111111',
  '00000000000000000000',
  '11101111011111111011',
  '00000000000000000000',
  '01111111111011111111',
  '00000000000000000000',
  '11111011111110111011',
  '00000000000000000000',
  '01111111101111111111',
  '00000000000000000000',
  '11101111111101111011',
  '00000000000000000000',
  '01111110111111111111',
  '00000000000000000000',
  '11111011111111101111',
  '00000000000000000000',
  '00000000000000000000',
];
export const size = grid.length;
export const cells = grid.join('').split('').map((_, i) => i);
export const row = (i: number) => Math.floor(i / size);
export const col = (i: number) => i % size;
export const open = (i: number) => grid[row(i)]?.[col(i)] === '0';

export const strategies = {
  bfs: 'Breadth-First Search', ucs: 'Uniform-Cost Search',
  dfs: 'Depth-First Search', dls: 'Depth-Limited Search',
  ids: 'Iterative Deepening Search', greedy: 'Greedy Best-First Search',
  astar: 'A*', generalized: 'Generalized A*',
};
export type Strategy = keyof typeof strategies;

type Entry = { cell: number; depth: number; priority: number; parent?: Entry };

export function solve(method: Strategy, start: number, goal: number, limit = 60, alpha = 0.5) {
  const expanded: number[] = [];
  const bounded = method === 'dls' || method === 'ids';
  const stack = method === 'dfs' || bounded;
  function priority(i: number, g: number) {
    const h = Math.abs(row(i) - row(goal)) + Math.abs(col(i) - col(goal));
    switch (method) {
      case 'greedy': return h;
      case 'astar': return g + h;
      case 'generalized': return (1 - alpha) * g + alpha * h;
      default: return g;
    }
  }

  function search(maxDepth: number) {
    const best = new Map<number, number>();
    const frontier: Entry[] = [{ cell: start, depth: 0, priority: 0 }];
    while (frontier.length) {
      if (!stack && method !== 'bfs') frontier.sort((a,b) => a.priority - b.priority);
      const current = (stack ? frontier.pop() : frontier.shift())!;
      const { cell, depth } = current;
      if (cell === goal) {
        const path: number[] = [];
        for (let step: Entry | undefined = current; step; step = step.parent) path.push(step.cell);
        return path.reverse();
      }
      if (depth >= maxDepth) continue;
      const previous = best.get(cell);
      if (previous !== undefined && (previous <= depth || method === 'dfs' || method === 'greedy')) continue;
      best.set(cell, depth);
      expanded.push(cell);
      for (const next of [cell - size, cell + size, cell - 1, cell + 1]) {
        if (!open(next) || Math.abs(col(next) - col(cell)) > 1) continue;
        frontier.push({ cell: next, depth: depth + 1, priority: priority(next, depth + 1), parent: current });
      }
    }
    return [];
  }

  if (method === 'ids') {
    for (let bound = 0; bound < cells.length; bound++) {
      const path = search(bound);
      if (path.length) return { expanded, path };
    }
    return { expanded, path: [] };
  }
  return { expanded, path: search(method === 'dls' ? limit : Infinity) };
}
