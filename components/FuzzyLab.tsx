'use client';

import { useState } from 'react';
import { curves, infer } from '../lib/fuzzy';

const stages = [
  ['3 signals', 'Each from 0 to 1'],
  ['Fuzzification', 'Low, medium, high'],
  ['27 rules', 'Min AND, min clipping'],
  ['Aggregation', 'Max of 5 output sets'],
  ['Centroid', 'Score from 0 to 100'],
];

function points(values: number[]) {
  return values.map((y, x) => `${x * 3},${100 - y * 96}`).join(' ');
}

export default function FuzzyLab() {
  const [inputs, setInputs] = useState([0.8, 0.7, 0.1]);
  const { score, envelope } = infer(inputs[0], inputs[1], inputs[2]);
  return <>
    <section className="study-panel">
      <h2 className="font-semibold text-lg mb-5">Draft course model · Mamdani inference</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        <div className="space-y-5">
          {['Semantic similarity', 'Keyword similarity', 'Source reliability'].map((name, i) => (
            <label key={name} className="block">
              {name} <span className="float-right font-semibold">{inputs[i].toFixed(2)}</span>
              <input type="range" aria-label={name} min="0" max="1" step="0.01" value={inputs[i]}
                onChange={event => setInputs(inputs.map((v,j) => i === j ? event.target.valueAsNumber : v))} />
            </label>
          ))}
        </div>
        <figure>
          <figcaption className="flex items-baseline justify-between gap-1">
            Relevance score
            <output className="text-3xl font-semibold text-accent">{score.toFixed(2)}</output>
          </figcaption>
          <svg viewBox="0 0 300 104" aria-hidden className="w-full mt-3 overflow-visible">
            {curves.map((curve,i) => <polyline key={i} points={points(curve)} stroke="currentColor" opacity=".35" fill="none" />)}
            <polygon points={`0,100 ${points(envelope)} 300,100`} fill="var(--color-accent)" opacity=".32"/>
            <polyline points={points(envelope)} fill="none" stroke="var(--color-accent)" strokeWidth="2"/>
            <path d={`M${score*3} 0v102`} stroke="currentColor" strokeWidth="2" strokeDasharray="4 2"/>
          </svg>
          <div className="flex justify-between text-xs" aria-hidden>{[0,25,50,75,100].map(x => <span key={x}>{x}</span>)}</div>
          <p className="text-sm text-secondary mt-2">Shading shows aggregate membership. The dashed line marks its centroid.</p>
        </figure>
      </div>
    </section>
    <figure>
      <figcaption className="text-xl font-semibold mb-4">Inference pipeline</figcaption>
      <ol className="flex flex-col md:flex-row gap-2">
        {stages.map(([name, detail], i) => (
          <li key={name} className="flex flex-col md:flex-row flex-1 gap-2 items-center">
            <div className="w-full border border-primary/25 rounded-lg px-2 py-3 text-center text-sm md:min-h-24">
              <strong className="block mb-1">{name}</strong>
              <span className="text-secondary">{detail}</span>
            </div>
            {i < stages.length - 1 && <span aria-hidden className="rotate-90 md:rotate-0 text-accent">→</span>}
          </li>
        ))}
      </ol>
    </figure>
  </>;
}
