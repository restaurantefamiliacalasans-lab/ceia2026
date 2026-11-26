import { kits, products, PROTEINS, ADDON_OPTION, Size, Money } from '../data/catalog';
import { settings } from '../data/settings';
export const brl = (c: Money) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export interface KitLine { kind: 'kit'; kitId: string; size: Size; protein: string; removed: string[]; addons: Record<string, number>; qty: number }
export interface ProdLine { kind: 'product'; productId: string; optionId: string; qty: number }
export type Line = KitLine | ProdLine;
export const lineKey = (l: Line) => JSON.stringify(l.kind === 'kit'
  ? { ...l, qty: 0, removed: [...l.removed].sort(), addons: Object.fromEntries(Object.entries(l.addons).sort()) } : { ...l, qty: 0 });
export interface Described { title: string; sub: string[]; unit: Money; pending: string[]; valid: boolean }
const BAD: Described = { title: 'Item indisponível', sub: [], unit: 0, pending: [], valid: false };
export const CHANGE_MSG = 'Esta alteração precisa ser confirmada pela nossa equipe.';
export function describe(l: Line): Described {
  if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > 99) return BAD;
  if (l.kind === 'product') {
    const p = products.find(x => x.id === l.productId), o = p?.options.find(x => x.id === l.optionId);
    if (!p || !o || !p.available || !(o.price > 0)) return BAD;
    return { title: p.name, sub: [o.label], unit: o.price, pending: [], valid: true };
  }
  const k = kits.find(x => x.id === l.kitId);
  if (!k || !k.available || !k.prices[l.size]) return BAD;
  let unit = k.prices[l.size]; const pending: string[] = [];
  const sub = [`${l.size} pessoas`, 'Composição: ' + k.items.map(i => i.label).join('; ')];
  if (l.protein !== k.protein) {
    const name = PROTEINS[l.protein]; if (!name) return BAD;
    const sw = k.swaps?.[l.protein]?.[l.size];
    if (sw !== undefined) { unit += sw; sub.push(`Proteína trocada: ${name} (${sw < 0 ? '−' : '+'}${brl(Math.abs(sw))})`); }
    else { sub.push(`Proteína trocada: ${name} (valor a confirmar)`); pending.push(CHANGE_MSG); }
  }
  const rem = k.items.filter(i => i.id !== 'protein' && l.removed.includes(i.id));
  if (rem.length) { sub.push('Retirar: ' + rem.map(i => i.label).join(', ')); pending.push(CHANGE_MSG); }
  for (const [id, q] of Object.entries(l.addons)) {
    const p = products.find(x => x.id === id), o = p?.options.find(x => x.id === ADDON_OPTION);
    if (!p || !o || !p.available || !Number.isInteger(q) || q < 1 || q > 20) return BAD;
    unit += o.price * q; sub.push(`Adicional: ${q}× ${p.name} (${o.label}) +${brl(o.price * q)}`);
  }
  return { title: k.name, sub, unit, pending, valid: true };
}
export type Mode = 'retirada' | 'entrega' | null;
export function totals(lines: Line[], mode: Mode, fee?: Money) {
  let subtotal = 0, pending = false;
  for (const l of lines) { const d = describe(l); if (!d.valid) continue; subtotal += d.unit * l.qty; if (d.pending.length) pending = true; }
  const feeKnown = mode === 'retirada' ? 0 : mode === 'entrega' ? fee : undefined;
  const total = subtotal + (feeKnown ?? 0);
  const deposit = Math.round(total * settings.depositPct / 100);
  return { subtotal, feeKnown, total, deposit, balance: total - deposit, definitive: !pending && feeKnown !== undefined };
}
