import { Money } from '../data/catalog';
import { settings } from '../data/settings';
import { brl, totals, Line, Mode } from '../utils/pricing';
export default function Summary({ lines, mode, fee }: { lines: Line[]; mode: Mode; fee?: Money }) {
  const t = totals(lines, mode, fee);
  return (<dl className="sum">
    <div><dt>Subtotal</dt><dd>{brl(t.subtotal)}</dd></div>
    <div><dt>Taxa de entrega</dt><dd>{t.feeKnown === undefined ? 'A confirmar' : t.feeKnown === 0 ? 'Sem taxa (retirada)' : brl(t.feeKnown)}</dd></div>
    <div className="tot"><dt>Total {t.definitive ? '' : '(provisório)'}</dt><dd>{brl(t.total)}</dd></div>
    <div><dt>Sinal de {settings.depositPct}%</dt><dd>{brl(t.deposit)}</dd></div>
    <div><dt>Saldo restante</dt><dd>{brl(t.balance)}</dd></div>
    {t.feeKnown === undefined && <p className="note">{settings.feePendingText} O total não é definitivo enquanto houver valores pendentes.</p>}
    {t.feeKnown !== undefined && !t.definitive && <p className="note">Há alterações a confirmar pela equipe: o total ainda não é definitivo.</p>}
  </dl>);
}
