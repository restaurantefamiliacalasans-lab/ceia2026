import { useEffect, useState } from 'react';
import { Line, describe, lineKey } from '../utils/pricing';
const KEY = 'calasans-ceia-2026-cart';
function load(): Line[] {
  try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter((l: Line) => l && describe(l).valid) : []; } catch { return []; }
}
export function useCart() {
  const [lines, setLines] = useState<Line[]>(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* ignora */ } }, [lines]);
  const add = (n: Line) => { if (!describe(n).valid) return; setLines(p => { const k = lineKey(n); const i = p.findIndex(x => lineKey(x) === k);
    return i < 0 ? [...p, n] : p.map((x, j) => j === i ? { ...x, qty: Math.min(99, x.qty + n.qty) } : x); }); };
  const setQty = (i: number, q: number) => setLines(p => p.map((x, j) => j === i ? { ...x, qty: Math.max(1, Math.min(99, Math.floor(q) || 1)) } : x));
  const remove = (i: number) => setLines(p => p.filter((_, j) => j !== i));
  const clear = () => setLines([]);
  return { lines, add, setQty, remove, clear, count: lines.reduce((s, l) => s + l.qty, 0) };
}
