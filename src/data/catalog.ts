// CATÁLOGO EDITÁVEL — preços em REAIS dentro de m(...); viram centavos inteiros.
export type Size = 2 | 4 | 6;
export type Money = number; // centavos
export const m = (r: number): Money => Math.round(r * 100);
export const SIZES: Size[] = [2, 4, 6];
export const PROTEINS: Record<string, string> = {
  frango: 'Frango inteiro assado recheado com farofa', lombo: 'Lombo suíno ao molho de laranja e ervas',
  maminha: 'Maminha ao molho madeira', cupim: 'Cupim assado lentamente, com seu molho',
};
export interface Kit {
  id: string; name: string; desc: string; image: string; available: boolean;
  prices: Record<Size, Money>; protein: string; items: { id: string; label: string }[];
  // Preço da troca de proteína por tamanho (diferença entre kits listados). Sem entrada = "a confirmar pela equipe".
  swaps?: Record<string, Record<Size, Money>>;
}
const P = (a: number, b: number, c: number): Record<Size, Money> => ({ 2: m(a), 4: m(b), 6: m(c) });
export const kits: Kit[] = [
  { id: 'essencial', name: 'Kit Essencial', image: 'kit-essencial.jpg', available: true, protein: 'frango',
    desc: 'O clássico da mesa de Natal, preparado com cuidado e sabor de casa.', prices: P(119, 229, 339),
    items: [{ id: 'protein', label: 'Frango inteiro assado recheado com farofa' }, { id: 'arroz', label: 'Arroz natalino' }, { id: 'farofa', label: 'Farofa especial' }, { id: 'salpicao', label: 'Salpicão de frango' }, { id: 'batata', label: 'Batatas rústicas com ervas' }] },
  { id: 'especial', name: 'Kit Especial', image: 'kit-especial.jpg', available: true, protein: 'lombo',
    desc: 'Lombo suculento ao molho de laranja, com acompanhamentos que valorizam a ceia.', prices: P(139, 269, 399),
    items: [{ id: 'protein', label: 'Lombo suíno ao molho de laranja e ervas' }, { id: 'arroz', label: 'Arroz natalino' }, { id: 'farofa', label: 'Farofa de bacon e cebola caramelizada' }, { id: 'salpicao', label: 'Salpicão de frango' }, { id: 'batata', label: 'Batatas gratinadas' }] },
  { id: 'celebracao-maminha', name: 'Kit Celebração — Maminha', image: 'kit-celebracao-maminha.jpg', available: true, protein: 'maminha',
    desc: 'Maminha macia ao molho madeira, para uma noite de celebração.', prices: P(219, 419, 609),
    swaps: { cupim: { 2: m(-20), 4: m(-40), 6: m(-60) } }, // diferença entre os preços dos dois kits
    items: [{ id: 'protein', label: 'Maminha ao molho madeira' }, { id: 'arroz', label: 'Arroz cremoso com alho-poró' }, { id: 'farofa', label: 'Farofa de castanhas' }, { id: 'salada', label: 'Salada tropical' }, { id: 'batata', label: 'Batatas gratinadas' }] },
  { id: 'celebracao-cupim', name: 'Kit Celebração — Cupim', image: 'kit-celebracao-cupim.jpg', available: true, protein: 'cupim',
    desc: 'Cupim assado lentamente, com seu molho. Alternativa à versão com maminha.', prices: P(199, 379, 549),
    swaps: { maminha: { 2: m(20), 4: m(40), 6: m(60) } },
    items: [{ id: 'protein', label: 'Cupim assado lentamente, acompanhado de seu molho' }, { id: 'arroz', label: 'Arroz cremoso com alho-poró' }, { id: 'farofa', label: 'Farofa de castanhas' }, { id: 'salada', label: 'Salada tropical' }, { id: 'batata', label: 'Batatas gratinadas' }] },
];
export type Group = 'side' | 'protein' | 'dessert';
export interface Product { id: string; group: Group; name: string; desc: string; image: string; available: boolean; options: { id: string; label: string; price: Money }[] }
const w2 = (a: number, b: number) => [{ id: '500g', label: '500 g', price: m(a) }, { id: '1kg', label: '1 kg', price: m(b) }];
const w3 = (a: number, b: number, c: number) => [...w2(a, b), { id: '1500g', label: '1,5 kg', price: m(c) }];
export const products: Product[] = [
  { id: 'arroz-natalino', group: 'side', name: 'Arroz natalino', desc: 'Soltinho, com toques aromáticos.', image: 'arroz-natalino.jpg', available: true, options: w2(19.9, 34.9) },
  { id: 'farofa-especial', group: 'side', name: 'Farofa especial', desc: 'Crocante e bem temperada.', image: 'farofa-especial.jpg', available: true, options: w2(19.9, 34.9) },
  { id: 'salpicao', group: 'side', name: 'Salpicão de frango', desc: 'Cremoso, fresco e tradicional.', image: 'salpicao.jpg', available: true, options: w2(24.9, 44.9) },
  { id: 'batatas-rusticas', group: 'side', name: 'Batatas rústicas', desc: 'Assadas com ervas.', image: 'batatas-rusticas.jpg', available: true, options: w2(19.9, 34.9) },
  { id: 'batatas-gratinadas', group: 'side', name: 'Batatas gratinadas', desc: 'Douradas e cremosas.', image: 'batatas-gratinadas.jpg', available: true, options: w2(24.9, 44.9) },
  { id: 'salada-tropical', group: 'side', name: 'Salada tropical', desc: 'Leve e colorida.', image: 'salada-tropical.jpg', available: true, options: w2(22.9, 39.9) },
  { id: 'arroz-alho-poro', group: 'side', name: 'Arroz cremoso com alho-poró', desc: 'Textura cremosa e sabor delicado.', image: 'arroz-alho-poro.jpg', available: true, options: w2(24.9, 44.9) },
  { id: 'farofa-castanhas', group: 'side', name: 'Farofa de castanhas', desc: 'Com a crocância das castanhas.', image: 'farofa-castanhas.jpg', available: true, options: w2(29.9, 54.9) },
  { id: 'p-frango', group: 'protein', name: 'Frango inteiro assado recheado', desc: 'Assado e recheado com farofa.', image: 'kit-essencial.jpg', available: true, options: [{ id: 'un', label: 'Unidade', price: m(89.9) }] },
  { id: 'p-lombo', group: 'protein', name: 'Lombo suíno ao molho de laranja', desc: 'Suculento, com molho de laranja.', image: 'kit-especial.jpg', available: true, options: w2(49.9, 89.9) },
  { id: 'p-maminha', group: 'protein', name: 'Maminha ao molho madeira', desc: 'Macia, com molho madeira.', image: 'maminha-molho.jpg', available: true, options: w2(89.9, 169.9) },
  { id: 'p-cupim', group: 'protein', name: 'Cupim assado', desc: 'Assado lentamente.', image: 'cupim-assado.jpg', available: true, options: w2(79.9, 149.9) },
  { id: 'd-pave', group: 'dessert', name: 'Pavê de chocolate', desc: 'Camadas cremosas de chocolate.', image: 'pave-chocolate.jpg', available: true, options: w3(39, 69, 99) },
  { id: 'd-pudim', group: 'dessert', name: 'Pudim', desc: 'Clássico, com calda de caramelo.', image: 'pudim.jpg', available: true, options: w3(35, 65, 95) },
  { id: 'd-banoffee', group: 'dessert', name: 'Banoffee', desc: 'Banana, doce de leite e chantilly.', image: 'banoffee.jpg', available: true, options: w3(45, 79, 115) },
  { id: 'd-manjar', group: 'dessert', name: 'Manjar de coco', desc: 'Delicado e cremoso.', image: 'manjar-coco.jpg', available: true, options: w3(35, 65, 95) },
];
// Adicionais no personalizador: cobrados pelo preço de 500 g do produto avulso.
export const ADDON_OPTION = '500g';
