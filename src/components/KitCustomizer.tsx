import { useState } from 'react';
import { Kit, SIZES, Size, PROTEINS, products, ADDON_OPTION } from '../data/catalog';
import { Line, KitLine, describe, brl } from '../utils/pricing';
export default function KitCustomizer({ kit, initialSize, onClose, onAdd, closed }: { kit: Kit; initialSize: Size; onClose: () => void; onAdd: (l: Line) => void; closed: boolean }) {
  const [size, setSize] = useState<Size>(initialSize); const [protein, setProtein] = useState(kit.protein);
  const [removed, setRemoved] = useState<string[]>([]); const [addons, setAddons] = useState<Record<string, number>>({}); const [qty, setQty] = useState(1);
  const line: KitLine = { kind: 'kit', kitId: kit.id, size, protein, removed, addons, qty };
  const d = describe(line);
  const toggle = (id: string) => setRemoved(r => r.includes(id) ? r.filter(x => x !== id) : [...r, id]);
  const setAddon = (id: string, q: number) => setAddons(a => { const n = { ...a }; if (q <= 0) delete n[id]; else n[id] = Math.min(20, q); return n; });
  const addable = products.filter(p => p.group !== 'protein' && p.available);
  return (<div className="overlay" role="dialog" aria-modal="true" aria-label={'Personalizar ' + kit.name} onClick={onClose}>
    <div className="panel modal" onClick={e => e.stopPropagation()}>
      <div className="row between"><h2>{kit.name}</h2><button className="icon" aria-label="Fechar" onClick={onClose}>✕</button></div>
      <h4>Tamanho</h4><div className="seg">{SIZES.map(s => <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s} pessoas · {brl(kit.prices[s])}</button>)}</div>
      <h4>Proteína principal</h4>
      <select value={protein} onChange={e => setProtein(e.target.value)} aria-label="Proteína">{Object.entries(PROTEINS).map(([k, v]) => {
        const sw = k === kit.protein ? undefined : kit.swaps?.[k]?.[size];
        return <option key={k} value={k}>{v}{k === kit.protein ? ' (do kit)' : sw !== undefined ? ` (${sw < 0 ? '−' : '+'}${brl(Math.abs(sw))})` : ' (valor a confirmar)'}</option>; })}</select>
      <h4>Composição — desmarque para retirar</h4>
      <ul className="checks">{kit.items.map(i => <li key={i.id}>{i.id === 'protein' ? <span>✓ {PROTEINS[protein]}</span> :
        <label><input type="checkbox" checked={!removed.includes(i.id)} onChange={() => toggle(i.id)} /> {i.label}</label>}</li>)}</ul>
      {removed.length > 0 && <p className="note">{describe(line).pending[0]} A retirada não gera desconto automático.</p>}
      <h4>Acrescentar (500 g cada)</h4>
      <ul className="addons">{addable.map(p => { const o = p.options.find(x => x.id === ADDON_OPTION)!; const q = addons[p.id] || 0;
        return <li key={p.id} className="row between"><span>{p.name} <small className="muted">{brl(o.price)}</small></span>
          <div className="qty"><button aria-label={'Menos ' + p.name} onClick={() => setAddon(p.id, q - 1)}>−</button><span>{q}</span><button aria-label={'Mais ' + p.name} onClick={() => setAddon(p.id, q + 1)}>+</button></div></li>; })}</ul>
      <div className="sticky"><div className="row between"><div className="qty"><button aria-label="Diminuir" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button aria-label="Aumentar" onClick={() => setQty(Math.min(20, qty + 1))}>+</button></div>
        <strong className="price">{d.valid ? brl(d.unit * qty) : '—'}</strong></div>
      {d.pending.length > 0 && <p className="note">Há alterações sem valor cadastrado: o preço mostrado não as inclui e elas serão confirmadas pela equipe.</p>}
      <button className="btn" disabled={closed || !d.valid} onClick={() => { onAdd(line); onClose(); }}>Adicionar ao carrinho</button></div>
    </div></div>);
}
