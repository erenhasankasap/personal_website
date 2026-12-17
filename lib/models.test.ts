import { describe, expect, it } from 'vitest';
import { infer } from './fuzzy';
import { col, open, row, solve, strategies, type Strategy } from './maze';

describe('Draft Mamdani model', () => {
  // Independent Python Fraction evaluation of each .fis rule at x = 0..100.
  // First five rows are from run_scenarios.m.
  it.each([
    [0.1, 0.1, 0.1, 9.018518518518519],
    [0.9, 0.9, 0.9, 90.98148148148148],
    [0.8, 0.7, 0.1, 65.91008293321694],
    [0.8, 0.7, 0.9, 90.04878048780488],
    [0.9, 0.1, 0.9, 75],
    [0.31, 0.68, 0.42, 45.03947803105385],
    [0.65, 0.35, 0.74, 59.37657748611812],
    [1, 1, 0, 75],
    [0.5, 0.5, 0.5, 50],
  ])('matches the reference at %f, %f, %f', (s,k,r,expected) => {
    expect(infer(s,k,r).score).toBeCloseTo(expected, 10);
  });

  it('resolves every single-rule peak in FIS order', () => {
    const levels = [0, 0.5, 1];
    const expected = '111122223123234344234345455';
    const scores = [0, 487/54, 25, 50, 75, 100-487/54];
    let i = 0;
    for (const s of levels) for (const k of levels) for (const r of levels) {
      expect(infer(s,k,r).score).toBeCloseTo(scores[Number(expected[i++])], 10);
    }
  });
});

describe('Course maze', () => {
  it.each(Object.keys(strategies) as Strategy[])('finds a valid route with %s', method => {
    const { expanded, path } = solve(method, 0, 399);
    expect(expanded[0]).toBe(0);
    expect(path[0]).toBe(0);
    expect(path.at(-1)).toBe(399);
    expect(path.every(open)).toBe(true);
    expect(path.slice(1).every((n,i) =>
      Math.abs(row(n)-row(path[i])) + Math.abs(col(n)-col(path[i])) === 1)).toBe(true);
    if (method !== 'dls') {
      // Scenario S1 in section 4.3 of the report, plus IDS at its first feasible bound.
      expect(path.length - 1).toBe(method === 'dfs' ? 174 : method === 'greedy' ? 68 : 58);
    }
  });
  it('respects depth and weight limits', () => {
    expect(solve('dls',0,399,57).path).toEqual([]);
    expect(solve('dls',0,399,58).path).toHaveLength(59);
    expect(solve('generalized',0,380,60,0)).toEqual(solve('ucs',0,380));
    expect(solve('generalized',0,399,60,1).path).toEqual(solve('greedy',0,399).path);
    expect(solve('astar',0,380).path.length - 1).toBe(53);
    expect(solve('bfs',0,1)).toEqual({ expanded: [0], path: [0,1] });
  });
});
