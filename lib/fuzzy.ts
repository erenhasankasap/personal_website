// RAG_Mamdani_Draft.fis, ordered by semantic, keyword, then source level.
// Consequents are one-based, from VeryLow (1) to VeryHigh (5).
const rules = [
  1,1,1, 1,2,2, 2,2,3,
  1,2,3, 2,3,4, 3,4,4,
  2,3,4, 3,4,5, 4,5,5,
];

function trapezoid(x: number, a: number, b: number, c: number, d: number) {
  if (x < a || x > d) return 0;
  if (x < b) return (x - a) / (b - a);
  if (x > c) return (d - x) / (d - c);
  return 1;
}

function memberships(x: number) {
  return [
    trapezoid(x, 0, 0, 0.2, 0.5),
    trapezoid(x, 0.2, 0.5, 0.5, 0.8),
    trapezoid(x, 0.5, 0.8, 1, 1),
  ];
}

export const curves = [
  [0, 0, 10, 25], [0, 25, 25, 50], [25, 50, 50, 75],
  [50, 75, 75, 100], [75, 90, 100, 100],
].map(([a,b,c,d]) => Array.from({length: 101}, (_, x) => trapezoid(x, a,b,c,d)));

export function infer(semantic: number, keyword: number, source: number) {
  const [s,k,r] = [semantic,keyword,source].map(memberships);
  const heights = curves.map(() => 0);
  rules.forEach((label, i) => {
    const strength = Math.min(s[Math.floor(i / 9)], k[Math.floor(i / 3) % 3], r[i % 3]);
    heights[label - 1] = Math.max(heights[label - 1], strength);
  });
  // Combining equal consequents before clipping gives the same max-min envelope.
  const envelope = curves[0].map((_, x) =>
    Math.max(...curves.map((curve, i) => Math.min(curve[x], heights[i])))
  );
  const mass = envelope.reduce((sum, y) => sum + y, 0);
  const moment = envelope.reduce((sum, y, x) => sum + x * y, 0);
  return { score: moment / mass, envelope };
}
