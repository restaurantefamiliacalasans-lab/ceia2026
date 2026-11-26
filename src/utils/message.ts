import { settings } from '../data/settings';
import { Form } from './validation';
import { Line, describe, totals, brl, Mode } from './pricing';
export function buildMessage(f: Form, lines: Line[], fee?: number) {
  const t = totals(lines, f.mode as Mode, fee);
  const date = settings.dates.find(d => d.value === f.date)?.label ?? f.date;
  const addr = f.mode === 'entrega' ? `${f.street}, ${f.number}${f.complement ? ' - ' + f.complement : ''} — ${f.bairro}${f.cep ? ' — CEP ' + f.cep : ''}${f.ref ? ' (ref.: ' + f.ref + ')' : ''}` : `Retirada — ${settings.address}`;
  const items = lines.map(l => ({ l, d: describe(l) })).filter(x => x.d.valid).map(({ l, d }) =>
    `• ${l.qty}× ${d.title} — ${brl(d.unit)} un.\n` + d.sub.filter(s => !s.startsWith('Composição')).map(s => '   - ' + s).join('\n') +
    (d.pending.length ? '\n   - ⚠ ' + d.pending[0] : '')).join('\n');
  return [
    'CEIA DE NATAL 2026 — FAMÍLIA CALASANS', '', 'DADOS DO CLIENTE',
    `Nome: ${f.name}`, `WhatsApp: ${f.phone}`, `Modalidade: ${f.mode === 'entrega' ? 'Entrega' : 'Retirada'}`,
    `Data: ${date}`, `Horário solicitado: ${f.time}`, `Endereço: ${addr}`, `Contato preferido: ${f.contact || 'WhatsApp'}`, '',
    'ITENS DO PEDIDO', items, '', 'RESUMO FINANCEIRO',
    `Subtotal: ${brl(t.subtotal)}`,
    `Taxa de entrega: ${t.feeKnown === undefined ? settings.feePendingText : t.feeKnown === 0 ? 'Sem taxa (retirada)' : brl(t.feeKnown)}`,
    `Total${t.definitive ? '' : ' (provisório, sujeito a confirmação)'}: ${brl(t.total)}`,
    `Sinal de ${settings.depositPct}%: ${brl(t.deposit)}`, `Saldo restante: ${brl(t.balance)}`, '',
    `Observações: ${f.notes || '—'}`, `Restrições alimentares: ${f.restrictions || '—'}`, '', settings.finalNote,
  ].join('\n');
}
export const whatsappUrl = (msg: string) => `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`;
export const mailtoUrl = (msg: string) => `mailto:${settings.email}?subject=${encodeURIComponent('Encomenda Ceia de Natal 2026 — Família Calasans')}&body=${encodeURIComponent(msg)}`;
