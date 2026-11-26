import { useState } from 'react';
import { kits, products, SIZES, Size, Kit } from './data/catalog';
import { settings, isClosed } from './data/settings';
import { brl, Line } from './utils/pricing';
import { useCart } from './hooks/useCart';
import Img from './components/Img';
import ProductCard from './components/ProductCard';
import KitCustomizer from './components/KitCustomizer';
import Cart from './components/Cart';
const base = import.meta.env.BASE_URL;
const nav = [['inicio', 'Início'], ['essencia', 'Nossa essência'], ['kits', 'Nossos kits'], ['monte', 'Monte sua ceia'], ['acompanhamentos', 'Acompanhamentos'], ['sobremesas', 'Sobremesas'], ['encomendar', 'Como encomendar']];
function KitCard({ k, onAdd, onCustom, closed }: { k: Kit; onAdd: (l: Line) => void; onCustom: (k: Kit, s: Size) => void; closed: boolean }) {
  const [size, setSize] = useState<Size>(4);
  return (<article className="card">
    <Img file={k.image} alt={k.name} className="card-img" />
    <div className="card-body"><h3>{k.name}</h3><p className="muted">{k.desc}</p>
      <ul className="comp">{k.items.map(i => <li key={i.id}>{i.label}</li>)}</ul>
      <div className="seg" role="radiogroup" aria-label="Número de pessoas">{SIZES.map(s => <button key={s} role="radio" aria-checked={s === size} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s} pessoas<br /><b>{brl(k.prices[s])}</b></button>)}</div>
      <div className="row"><button className="btn ghost" onClick={() => onCustom(k, size)}>Personalizar</button>
        <button className="btn" disabled={closed || !k.available} onClick={() => onAdd({ kind: 'kit', kitId: k.id, size, protein: k.protein, removed: [], addons: {}, qty: 1 })}>Adicionar ao carrinho</button></div>
    </div></article>);
}
export default function App() {
  const cart = useCart(); const closed = isClosed();
  const [cartOpen, setCartOpen] = useState(false); const [menu, setMenu] = useState(false);
  const [custom, setCustom] = useState<{ k: Kit; s: Size } | null>(null); const [toast, setToast] = useState('');
  const add = (l: Line) => { if (closed) return; cart.add(l); setToast('Adicionado ao carrinho ✓'); setTimeout(() => setToast(''), 2200); };
  const list = (g: string) => products.filter(p => p.group === g).map(p => <ProductCard key={p.id} p={p} onAdd={add} closed={closed} />);
  return (<>
    <header className="top"><a href="#inicio" className="brand"><img src={base + 'logo.svg'} alt="Família Calasans" /></a>
      <nav className={menu ? 'open' : ''} aria-label="Principal">{nav.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{t}</a>)}</nav>
      <button className="cartbtn" onClick={() => setCartOpen(true)} aria-label={`Abrir carrinho, ${cart.count} itens`}>Carrinho <span className="badge">{cart.count}</span></button>
      <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button></header>
    <main>
      {closed && <div className="banner">{settings.closedMessage}</div>}
      <section id="inicio" className="hero"><Img file="hero-ceia.jpg" alt="Mesa de ceia de Natal" className="hero-img" />
        <div className="hero-in"><h1>Uma noite especial merece uma ceia à altura.</h1><p>Neste Natal, reúna quem você ama. Nós cuidamos dos sabores e dos detalhes.</p>
          <div className="row wrap"><a className="btn gold" href="#monte">Monte sua ceia</a><a className="btn ghost light" href="#kits">Conheça nossos kits</a></div>
          <small>Encomendas até {settings.deadlineLabel}, ou enquanto houver disponibilidade.<br />Retirada em 24 de dezembro de 2026.</small></div></section>
      <section id="essencia" className="sec two"><Img file="institucional.jpg" alt="Mesa posta" className="side-img" />
        <div><p className="eyebrow">Nossa cozinha, nossa essência</p><h2>Família Calasans — Gastronomia com alma.</h2>
          <p>Acreditamos que uma boa refeição vai muito além de servir à mesa. Está no cuidado com cada ingrediente, na técnica de preparo e no carinho presente em cada detalhe.</p>
          <p>No Família Calasans, valorizamos a comida de verdade, feita com identidade, dedicação e respeito aos sabores.</p>
          <p>Nossa proposta une o aconchego da cozinha que acolhe à atenção aos detalhes da gastronomia bem executada.</p>
          <p>Neste Natal, queremos fazer parte de um momento especial: uma mesa reunida, boas conversas e sabores preparados para compartilhar.</p>
          <p className="quote">Comida de verdade. Técnica. Experiência. Identidade.</p><p className="sign">Família Calasans — Loanda, Paraná.</p></div></section>
      <section id="kits" className="sec alt"><p className="eyebrow">Nossos kits</p><h2>Uma ceia pensada para compartilhar</h2>
        <p className="muted">O Kit Celebração com cupim é uma alternativa ao kit com maminha: escolha uma das versões.</p>
        <div className="grid">{kits.map(k => <KitCard key={k.id} k={k} onAdd={add} onCustom={(kk, s) => setCustom({ k: kk, s })} closed={closed} />)}</div></section>
      <section id="monte" className="sec"><p className="eyebrow">Monte sua ceia</p><h2>Proteínas</h2>
        <p className="muted">Escolha suas proteínas aqui, depois acrescente <a href="#acompanhamentos">acompanhamentos</a> e <a href="#sobremesas">sobremesas</a>. Os pesos se referem ao produto pronto, conforme apresentação anunciada — não ao peso cru.</p>
        <div className="grid">{list('protein')}</div></section>
      <section id="acompanhamentos" className="sec alt"><p className="eyebrow">Acompanhamentos</p><h2>Para completar a mesa</h2><div className="grid">{list('side')}</div></section>
      <section id="sobremesas" className="sec"><p className="eyebrow">Sobremesas</p><h2>Para fechar com doçura</h2><div className="grid">{list('dessert')}</div></section>
      <section id="encomendar" className="sec alt"><p className="eyebrow">Como encomendar</p><h2>Simples e sem cadastro</h2>
        <ol className="steps"><li>Escolha kits, proteínas, acompanhamentos e sobremesas.</li><li>Abra o carrinho e informe seus dados e a modalidade (retirada ou entrega).</li>
          <li>Envie a solicitação pelo WhatsApp (ou por e-mail).</li><li>Nossa equipe confere itens, disponibilidade, horário e taxa de entrega, e envia os dados do Pix para o sinal de {settings.depositPct}%.</li>
          <li>Após a confirmação do sinal, sua encomenda é confirmada. O saldo é pago na retirada ou na entrega.</li></ol>
        <p className="muted">Retirada: quinta-feira, 24 de dezembro de 2026, na {settings.address}. Entrega em Loanda-PR conforme disponibilidade; a taxa é calculada conforme o endereço e confirmada pela equipe.</p>
        <details id="politica"><summary>Política de encomendas e cancelamento</summary><ul>
          <li>Cancelamentos serão tratados individualmente, respeitando a legislação de defesa do consumidor.</li>
          <li>Antes do início da compra dos ingredientes e da produção, será realizada devolução integral quando cabível.</li>
          <li>Após o início da preparação, a equipe analisará os custos efetivamente incorridos e os direitos do consumidor.</li>
          <li>O direito legal de arrependimento, quando aplicável, será respeitado.</li>
          <li>Se não pudermos cumprir o pedido, ofereceremos as soluções legalmente cabíveis ao consumidor.</li>
          <li>As fotos do site são referências visuais e não representam, necessariamente, as preparações do restaurante.</li></ul></details></section>
    </main>
    <footer className="foot"><div><strong>Família Calasans</strong><br />Gastronomia com Alma.</div>
      <div><a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer">{settings.address}</a><br /><a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {settings.phoneDisplay}</a><br /><a href={'mailto:' + settings.email}>{settings.email}</a></div>
      <div>{nav.map(([id, t]) => <a key={id} href={'#' + id}>{t}</a>)}<a href="#politica" onClick={() => (document.getElementById('politica') as HTMLDetailsElement).open = true}>Política de encomendas e cancelamento</a></div>
      <small>Imagens meramente ilustrativas. © 2026 Família Calasans. Todos os direitos reservados.</small></footer>
    {custom && <KitCustomizer kit={custom.k} initialSize={custom.s} onClose={() => setCustom(null)} onAdd={add} closed={closed} />}
    {cartOpen && <Cart cart={cart} onClose={() => setCartOpen(false)} />}
    {toast && <div className="toast" role="status">{toast}</div>}
  </>);
}
