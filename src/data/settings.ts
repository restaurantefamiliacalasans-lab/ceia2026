// CONFIGURAÇÕES EDITÁVEIS — datas, horários, taxas, contatos e textos.
export const settings = {
  name: 'Restaurante Família Calasans',
  tagline: 'Gastronomia com alma.',
  address: 'Rua Osvaldo Nechi, 547 — Loanda-PR',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Osvaldo Nechi, 547, Loanda-PR'),
  phoneDisplay: '(44) 99178-0102',
  whatsapp: '5544991780102',
  email: 'restaurantefamiliacalasans@gmail.com',
  deadline: '2026-12-20T23:59:59-03:00',     // fim das encomendas
  deadlineLabel: '20 de dezembro de 2026',
  dates: [{ value: '2026-12-24', label: 'Quinta-feira, 24 de dezembro de 2026' }], // datas de retirada/entrega
  pickupWindows: [['10:30', '14:00'], ['16:00', '18:00']] as [string, string][],
  deliveryWindows: [['11:00', '14:00'], ['16:00', '18:00']] as [string, string][],
  slotMinutes: 30,
  slotCapacity: 0, // capacidade INDICATIVA por horário (0 = não definida). Não é aplicada: não há backend.
  depositPct: 50,
  priceAdjustPct: 10,
  // Taxas de entrega por bairro (minúsculas), em centavos. Ex.: { centro: 800 }. Vazio = sempre "a confirmar".
  deliveryFees: {} as Record<string, number>,
  closedMessage: 'Nosso período de encomendas para o Natal foi encerrado. Agradecemos por celebrar essa data conosco.',
  feePendingText: 'Taxa de entrega a confirmar pela equipe.',
  finalNote: 'Esta é uma solicitação de encomenda. A confirmação será realizada pela equipe do Família Calasans após verificar disponibilidade, valores e pagamento do sinal.',
};
export const isClosed = () => Date.now() > new Date(settings.deadline).getTime();
export function slots(w: [string, string][]) {
  const out: string[] = []; const toM = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
  for (const [a, b] of w) for (let m = toM(a); m <= toM(b); m += settings.slotMinutes)
    out.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
  return out;
}
export const feeFor = (bairro: string): number | undefined => settings.deliveryFees[bairro.trim().toLowerCase()];
