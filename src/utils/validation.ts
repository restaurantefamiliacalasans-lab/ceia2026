import { settings, slots } from '../data/settings';
export interface Form { name: string; phone: string; mode: 'retirada' | 'entrega' | ''; date: string; time: string; cep: string; street: string; number: string; bairro: string; complement: string; ref: string; notes: string; restrictions: string; contact: string }
export const emptyForm: Form = { name: '', phone: '', mode: '', date: settings.dates[0].value, time: '', cep: '', street: '', number: '', bairro: '', complement: '', ref: '', notes: '', restrictions: '', contact: 'WhatsApp' };
export function validate(f: Form): Record<string, string> {
  const e: Record<string, string> = {}, req = 'Campo obrigatório.';
  if (f.name.trim().split(/\s+/).length < 2) e.name = 'Informe nome e sobrenome.';
  const d = f.phone.replace(/\D/g, ''); if (d.length < 10 || d.length > 11) e.phone = 'Informe um WhatsApp com DDD.';
  if (!f.mode) e.mode = 'Escolha retirada ou entrega.';
  if (!settings.dates.some(x => x.value === f.date)) e.date = 'Escolha uma data.';
  const w = f.mode === 'entrega' ? settings.deliveryWindows : settings.pickupWindows;
  if (!f.time || !slots(w).includes(f.time)) e.time = 'Escolha um horário.';
  if (f.mode === 'entrega') { if (!f.street.trim()) e.street = req; if (!f.number.trim()) e.number = req; if (!f.bairro.trim()) e.bairro = req; }
  return e;
}
