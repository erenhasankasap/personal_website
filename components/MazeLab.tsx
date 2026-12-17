'use client';

import { useEffect, useState } from 'react';
import { cells, col, open, row, size, solve, strategies, type Strategy } from '../lib/maze';

const coordinates = (i: number) => `(${row(i)+1}, ${col(i)+1})`;
const last = cells.length - 1;
type Trace = ReturnType<typeof solve>;

export default function MazeLab() {
  const [start, setStart] = useState(0);
  const [goal, setGoal] = useState(last);
  const [target, setTarget] = useState<'Start' | 'Goal'>('Start');
  const [method, setMethod] = useState<Strategy>('astar');
  const [speed, setSpeed] = useState(3);
  const [alpha, setAlpha] = useState(0.5);
  const [limit, setLimit] = useState(60);
  const [trace, setTrace] = useState<Trace | null>(null);
  const [count, setCount] = useState(0);
  const done = trace && count === trace.expanded.length;
  const visited = new Set(trace?.expanded.slice(0, count));
  const path = new Set(done ? trace.path : []);

  useEffect(() => {
    if (!trace || done) return;
    const total = trace.expanded.length;
    const batch = Math.max(1, Math.ceil(total / 250));
    const timer = setInterval(() => setCount(n => Math.min(n + batch, total)), 160 / 2 ** speed);
    return () => clearInterval(timer);
  }, [trace, speed, done]);

  function clearTrace() {
    setTrace(null);
    setCount(0);
  }

  function run() {
    const result = solve(method, start, goal, limit, alpha);
    setTrace(result);
    setCount(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? result.expanded.length : 0);
  }

  function selectCell(i: number) {
    if (i === start || i === goal) {
      setTarget(i === start ? 'Start' : 'Goal');
      return;
    }
    clearTrace();
    if (target === 'Start') setStart(i);
    else setGoal(i);
    setTarget(target === 'Start' ? 'Goal' : 'Start');
  }

  return (
    <section className="study-panel">
      <h2 className="font-semibold text-lg">Search lab · TypeScript</h2>
      <p className="text-sm mt-1 mb-6 text-secondary">A browser implementation using the first maze from the C coursework. Select an endpoint, then a free cell.</p>
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 text-sm">
          <label className="block">Algorithm
            <select value={method} className="w-full mt-1" onChange={e => { clearTrace(); setMethod(e.target.value as Strategy); }}>
              {Object.entries(strategies).map(([id,name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          {method === 'dls' && <label className="block">Depth limit · {limit}
            <input type="range" min="0" max={last} value={limit} onChange={e => { clearTrace(); setLimit(e.target.valueAsNumber); }}/>
          </label>}
          {method === 'generalized' && <label className="block">Weight α · {alpha}
            <input type="range" min="0" max="1" step=".05" value={alpha} onChange={e => { clearTrace(); setAlpha(e.target.valueAsNumber); }}/>
          </label>}
          <div className="flex flex-wrap gap-2">
            {(['Start','Goal'] as const).map(name => <button key={name} className="action" aria-pressed={target === name}
              onClick={() => setTarget(name)}>{name} {coordinates(name === 'Start' ? start : goal)}</button>)}
          </div>
          <label className="block">Playback speed · {speed} / 5
            <input type="range" min="1" max="5" value={speed} onChange={e => setSpeed(e.target.valueAsNumber)} />
          </label>
          <div className="flex gap-2 flex-wrap pt-2">
            <button className="action" onClick={run}>Run search</button>
            <button className="action" onClick={() => { clearTrace(); setStart(0); setGoal(last); setTarget('Start'); }}>Reset</button>
            {trace && !done && <button className="action" onClick={() => setCount(trace.expanded.length)}>Skip playback</button>}
          </div>
          <p>Node expansions <strong>{count}</strong></p>
          <p role="status">Path length <strong>{done ? trace.path.length ? trace.path.length - 1 : 'No path within limit' : '—'}</strong></p>
          <div className="flex gap-4">
            <span><span className="inline-block size-3 bg-teal-600 mr-1"/>Visited</span>
            <span><span className="inline-block size-3 bg-amber-500 mr-1"/>Final path</span>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(20,minmax(0,1fr))] aspect-square w-full self-start bg-slate-700 gap-px border-2 border-slate-700"
          role="group" aria-label="Maze. Use arrow keys to move between free cells.">
          {cells.map(i => {
            if (!open(i)) return <span key={i}/>;
            const mark = i === start ? 'S' : i === goal ? 'G' : '';
            const color = mark ? 'bg-indigo-800 text-white' : path.has(i) ? 'bg-amber-500' : visited.has(i) ? 'bg-teal-600' : 'bg-white';
            return <button key={i} tabIndex={i === start ? 0 : -1} className={`${color} min-h-0 min-w-0 text-[10px] leading-none font-bold cursor-pointer hover:bg-indigo-400 focus-visible:z-10`}
              aria-label={`${mark || 'Cell'} ${coordinates(i)}`} onClick={() => selectCell(i)}
              onKeyDown={e => {
                const step = { ArrowUp: -size, ArrowDown: size, ArrowLeft: -1, ArrowRight: 1 }[e.key];
                if (!step) return;
                e.preventDefault();
                let next = i + step;
                while (next >= 0 && next <= last && !open(next)) next += step;
                (e.currentTarget.parentElement.children[next] as HTMLElement)?.focus();
              }}>{mark}</button>;
          })}
        </div>
      </div>
    </section>
  );
}
