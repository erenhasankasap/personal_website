import { cells, col, row, open, solve } from '../lib/maze';
import { infer } from '../lib/fuzzy';

const results = [
  ['Accuracy', '81.75%', '76.60%'],
  ['Recall', '35.42%', '56.22%'],
  ['F1 score', '46.19%', '51.52%'],
  ['ROC-AUC', '0.7419', '0.7465'],
];

function width(value: string) {
  return value.endsWith('%') ? value : Number(value) * 100 + '%';
}

export function Comparison() {
  return (
    <figure className="study-panel">
      <figcaption className="font-semibold text-lg mb-4">Reported results on the test split</figcaption>
      <table className="w-full text-left tabular-nums text-sm sm:text-base">
        <thead><tr><th>Metric</th><th>Baseline</th><th>Tuned</th></tr></thead>
        <tbody>{results.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row" className="font-medium">{name}</th>
            {values.map((value,i) => (
              <td key={value} className="py-2 w-1/3 pl-1">
                {value}
                <div aria-hidden className="mt-1 mr-2 bg-primary/10">
                  <div className={i ? 'h-2 bg-accent' : 'h-2 bg-secondary'} style={{width: width(value)}} />
                </div>
              </td>
            ))}
          </tr>
        ))}</tbody>
      </table>
      <p className="text-sm text-secondary mt-3">Each bar starts at zero. A full bar represents 100% or a ROC-AUC of 1.</p>
    </figure>
  );
}

export function Preview({ link }: { link: string }) {
  let drawing;
  if (link.endsWith('/maze-solver')) {
    const { path } = solve('astar', 0, 399);
    drawing = <g transform="translate(48 0) scale(4.2)">
      <path fill="currentColor" opacity=".65" d={cells.filter(i => !open(i)).map(i => `M${col(i)} ${row(i)}h1v1h-1z`).join('')} />
      <polyline points={path.map(i => `${col(i)+0.5},${row(i)+0.5}`).join(' ')} stroke="var(--color-accent)" strokeWidth=".8" fill="none" />
    </g>;
  } else if (link.endsWith('/credit-card-default-prediction')) {
    drawing = results.map(([,a,b],i) => <g key={a} transform={`translate(0 ${i*21})`}>
      <rect y="2" width={width(a)} height="6" fill="currentColor" opacity=".65"/>
      <rect y="10" width={width(b)} height="6" fill="var(--color-accent)"/>
    </g>);
  } else if (link.endsWith('/estiem-local-llm')) {
    drawing = <g fill="none" stroke="currentColor" strokeWidth="1.6">
      {[5,33,61].map(y => <g key={y} transform={`translate(10 ${y})`}>
        <rect width="33" height="18" rx="2" /><path d="M6 6h21M6 12h15" />
      </g>)}
      <path d="M43 14 Q64 14 70 42 M43 70 Q64 70 70 42 M43 42H83 M117 42H136"/>
      <circle cx="100" cy="42" r="17" stroke="var(--color-accent)" />
      <path d="M91 41h18m-8-7 8 7-8 7M136 29h36v23h-21l-10 8v-8h-5z"/>
    </g>;
  } else {
    drawing = [0.1,0.5,0.9].map((r,i) => {
      const { envelope } = infer(0.8,0.7,r);
      return <polyline key={r} points={envelope.map((y,x) => `${x*1.8},${78-y*98}`).join(' ')}
        stroke={i === 2 ? 'var(--color-accent)' : 'currentColor'} opacity={0.4+i*0.3} strokeWidth="2" fill="none" />;
    });
  }
  return <svg className="hidden md:block shrink-0 w-44 text-secondary" viewBox="0 0 180 84" aria-hidden>{drawing}</svg>;
}
