import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { describe, brl, Mode } from '../utils/pricing';
import { feeFor, settings, slots, isClosed } from '../data/settings';
import { Form, emptyForm, validate } from '../utils/validation';
import { buildMessage, whatsappUrl, mailtoUrl } from '../utils/message';
import Summary from './Summary';
type Cart = ReturnType<typeof useCart>;
export default function Cart({ cart, onClose }: { cart: Cart; onClose: () => void }) {
  const [step, setStep] = useState<'cart' | 'form' | 'sent'>('cart');
  const [f, setF] = useState<Form>(emptyForm); const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof Form, v: string) => setF(p => ({ ...p, [k]: v, ...(k === 'mode' ? { time: '' } : {}) }));
  const fee = f.mode === 'entrega' && f.bairro ? feeFor(f.bairro) : undefined;
  const closed = isClosed();
  const send = (via: 'wa' | 'mail') => {
    const e = validate(f); setErr(e); if (Object.keys(e).length || !cart.lines.length || closed) return;
    const msg = buildMessage(f, cart.lines, fee);
    if (via === 'wa') window.open(whatsappUrl(msg), '_blank', 'noopener'); else window.location.href = mailtoUrl(msg);
    setStep('sent');
  };
  const F = (k: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
    <label className="field">{label}<input value={f[k]} onChange={e => set(k, e.target.value)} aria-invalid={!!err[k]} {...props} />{err[k] && <em className="error">{err[k]}</em>}</label>;
  const w = f.mode === 'entrega' ? settings.deliveryWindows : settings.pickupWindows;
  return (<div className="overlay" onClick={onClose}><aside className="panel drawer" role="dialog" aria-modal="true" aria-label="Carrinho" onClick={e => e.stopPropagation()}>
    <div className="row between"><h2>{step === 'form' ? 'Finalizar encomenda' : 'Seu carrinho'}</h2><button className="icon" aria-label="Fechar" onClick={onClose}>✕</button></div>
    {closed && <p className="note">{settings.closedMessage}</p>}
    {step === 'sent' ? <div className="sent"><h3>Solicitação enviada.</h3>
      <p>Recebemos sua solicitação! Nossa equipe irá conferir os itens, disponibilidade, horário e eventual taxa de entrega. Após a confirmação dos dados e do sinal, sua encomenda será confirmada.</p>
      <p className="muted">Horário solicitado. A confirmação será realizada pela nossa equipe. Caso o WhatsApp ou o e-mail não tenham aberto, volte e tente novamente.</p>
      <button className="btn ghost" onClick={() => setStep('form')}>Voltar ao pedido</button> <button className="btn ghost" onClick={() => { cart.clear(); setStep('cart'); }}>Limpar carrinho</button></div>
    : step === 'cart' ? (cart.lines.length === 0 ? <p className="muted">Seu carrinho está vazio. Escolha um kit ou monte sua ceia.</p> : <>
      <ul className="lines">{cart.lines.map((l, i) => { const d = describe(l); return <li key={i}><div className="row between"><strong>{d.title}</strong><span>{brl(d.unit * l.qty)}</span></div>
        {d.sub.map((s, j) => <small key={j} className="muted block">{s}</small>)}{d.pending.slice(0, 1).map(p => <small key={p} className="note block">{p}</small>)}
        <div className="row between"><div className="qty"><button aria-label="Diminuir" onClick={() => cart.setQty(i, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label="Aumentar" onClick={() => cart.setQty(i, l.qty + 1)}>+</button></div>
          <button className="link" onClick={() => cart.remove(i)}>Remover</button></div></li>; })}</ul>
      <Summary lines={cart.lines} mode={null} />
      <button className="btn" disabled={closed} onClick={() => setStep('form')}>Finalizar encomenda</button></>)
    : <form noValidate onSubmit={e => e.preventDefault()}>
      {F('name', 'Nome completo *', { autoComplete: 'name' })}{F('phone', 'WhatsApp *', { type: 'tel', autoComplete: 'tel', placeholder: '(44) 9...' })}
      <fieldset className="field"><legend>Modalidade *</legend><div className="seg">{(['retirada', 'entrega'] as const).map(m => <button type="button" key={m} className={f.mode === m ? 'on' : ''} onClick={() => set('mode', m)}>{m === 'retirada' ? 'Retirada' : 'Entrega'}</button>)}</div>{err.mode && <em className="error">{err.mode}</em>}</fieldset>
      {f.mode === 'retirada' && <p className="muted">Retirada em {settings.address}.</p>}
      {f.mode === 'entrega' && <p className="muted">Atendemos Loanda-PR conforme disponibilidade. Endereços rurais e cidades vizinhas sujeitos à consulta. Consulte a taxa de entrega para seu endereço.</p>}
      <label className="field">Data desejada *<select value={f.date} onChange={e => set('date', e.target.value)}>{settings.dates.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}</select></label>
      <label className="field">Horário desejado *<select value={f.time} onChange={e => set('time', e.target.value)} disabled={!f.mode}><option value="">{f.mode ? 'Selecione' : 'Escolha a modalidade'}</option>{slots(w).map(s => <option key={s}>{s}</option>)}</select>{err.time && <em className="error">{err.time}</em>}</label>
      <p className="muted">Horário solicitado. A confirmação será realizada pela nossa equipe.</p>
      {f.mode === 'entrega' && <>{F('cep', 'CEP (se souber)', { inputMode: 'numeric' })}{F('street', 'Endereço *')}{F('number', 'Número *')}{F('bairro', 'Bairro *')}{F('complement', 'Complemento')}{F('ref', 'Ponto de referência')}</>}
      <label className="field">Observações<textarea rows={2} value={f.notes} onChange={e => set('notes', e.target.value)} /></label>
      <label className="field">Restrições alimentares<textarea rows={2} value={f.restrictions} onChange={e => set('restrictions', e.target.value)} /></label>
      <label className="field">Preferência de contato<select value={f.contact} onChange={e => set('contact', e.target.value)}><option>WhatsApp</option><option>Ligação</option><option>E-mail</option></select></label>
      <Summary lines={cart.lines} mode={(f.mode || null) as Mode} fee={fee} />
      <p className="muted">Sinal de {settings.depositPct}% por Pix para reservar; os dados de pagamento serão enviados pela equipe. Saldo na retirada ou entrega.</p>
      {Object.keys(err).length > 0 && <p className="error">Revise os campos destacados.</p>}
      <button type="button" className="btn wa" disabled={closed} onClick={() => send('wa')}>ENVIAR PEDIDO PELO WHATSAPP</button>
      <button type="button" className="btn ghost" disabled={closed} onClick={() => send('mail')}>Enviar por e-mail</button>
      <p className="muted">O e-mail abrirá no seu aplicativo; você precisa confirmar o envio por lá.</p>
      <button type="button" className="link" onClick={() => setStep('cart')}>← Voltar ao carrinho</button></form>}
  </aside></div>);
}
