import { useState } from 'react';
import { Product } from '../data/catalog';
import { brl, Line } from '../utils/pricing';
import Img from './Img';
export default function ProductCard({ p, onAdd, closed }: { p: Product; onAdd: (l: Line) => void; closed: boolean }) {
  const [opt, setOpt] = useState(p.options[0].id); const [qty, setQty] = useState(1);
  const o = p.options.find(x => x.id === opt)!; const off = closed || !p.available;
  return (<article className="card">
    <Img file={p.image} alt={p.name} className="card-img" />
    <div className="card-body"><h3>{p.name}</h3><p className="muted">{p.desc}</p>
      {p.options.length > 1 ? <div className="seg" role="radiogroup" aria-label="Peso">{p.options.map(x =>
        <button key={x.id} role="radio" aria-checked={x.id === opt} className={x.id === opt ? 'on' : ''} onClick={() => setOpt(x.id)}>{x.label}</button>)}</div>
        : <p className="muted">{o.label}</p>}
      <div className="row between"><strong className="price">{brl(o.price)}</strong>
        <div className="qty"><button aria-label="Diminuir" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button aria-label="Aumentar" onClick={() => setQty(Math.min(20, qty + 1))}>+</button></div></div>
      <button className="btn" disabled={off} onClick={() => onAdd({ kind: 'product', productId: p.id, optionId: opt, qty })}>{p.available ? 'Adicionar ao carrinho' : 'Indisponível'}</button>
    </div></article>);
}
