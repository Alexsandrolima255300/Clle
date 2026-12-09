import { useMemo, useState } from 'react'
import { Search, ShoppingBag, Menu, X, ArrowUpRight, ChevronRight, Headphones, Laptop, Smartphone, Watch, Gamepad2, SlidersHorizontal, Plus, Minus, Check, Truck, ShieldCheck, RotateCcw } from 'lucide-react'

const products = [
  { id: 1, name: 'iPhone 17 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 2, name: 'iPhone 17 Pro', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 3, name: 'iPhone 17', category: 'iPhone', price: 0, old: null, tag: 'Nova geração', color: 'Azul', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 4, name: 'iPhone 16 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 5, name: 'iPhone 16 Pro', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 6, name: 'iPhone 16', category: 'iPhone', price: 0, old: null, tag: 'Escolha versátil', color: 'Ultramarino', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 7, name: 'iPhone 15 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 8, name: 'iPhone 15', category: 'iPhone', price: 0, old: null, tag: 'Clássico', color: 'Preto', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 9, name: 'iPhone 14', category: 'iPhone', price: 0, old: null, tag: 'Clássico', color: 'Meia-noite', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 10, name: 'iPhone 13', category: 'iPhone', price: 0, old: null, tag: 'Clássico', color: 'Meia-noite', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' }
]
const categories = [{ name: 'Todos', icon: SlidersHorizontal }, { name: 'iPhone', icon: Smartphone }]
const money = value => value > 0 ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }) : 'Consulte'

function PhoneRender({ variant = 'standard', className = '' }) {
  const pro = variant === 'pro'
  return <svg className={`phone-render ${className}`} viewBox="0 0 520 390" role="img" aria-label="Renderização ilustrativa de iPhone em 3D">
    <defs>
      <linearGradient id="phone-metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f7f7f8"/><stop offset=".35" stopColor="#8b8d94"/><stop offset=".62" stopColor="#25272d"/><stop offset="1" stopColor="#d8d9dc"/></linearGradient>
      <linearGradient id="phone-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0b1020"/><stop offset=".48" stopColor="#526a9a"/><stop offset="1" stopColor="#b4c7ef"/></linearGradient>
      <linearGradient id="phone-back" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#343943"/><stop offset=".55" stopColor="#11151d"/><stop offset="1" stopColor="#687080"/></linearGradient>
      <filter id="phone-shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <ellipse cx="270" cy="344" rx="155" ry="18" fill="#101522" opacity=".16" filter="url(#phone-shadow)"/>
    <g className="phone-back" transform="translate(105 24) rotate(-13 120 165)">
      <rect x="16" y="8" width="220" height="350" rx="35" fill="url(#phone-metal)"/>
      <rect x="21" y="13" width="210" height="340" rx="31" fill="url(#phone-back)" stroke="#aeb2bc" strokeWidth="1.5"/>
      <rect x="35" y="27" width={pro ? 112 : 72} height={pro ? 112 : 72} rx="23" fill="#252a34" stroke="#858b98" strokeWidth="2"/>
      {(pro ? [[64,57],[116,57],[64,109]] : [[70,62],[105,98]]).map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="20" fill="#080b11" stroke="#aab2c0" strokeWidth="4"/><circle cx={cx} cy={cy} r="12" fill="#18283e"/><circle cx={cx-4} cy={cy-5} r="4" fill="#7898c8" opacity=".8"/></g>)}
      <circle cx="137" cy="112" r="7" fill="#e8eaf0"/><path d="M104 190c22-18 42-18 64 0-22 18-42 18-64 0Z" fill="#b7bdc9" opacity=".45"/>
    </g>
    <g className="phone-front" transform="translate(222 18) rotate(9 105 175)">
      <rect x="0" y="0" width="212" height="365" rx="37" fill="url(#phone-metal)"/>
      <rect x="5" y="5" width="202" height="355" rx="33" fill="#090b10"/>
      <rect x="11" y="11" width="190" height="343" rx="29" fill="url(#phone-screen)"/>
      <path d="M11 215c52-74 100-87 190-28v167H11Z" fill="#b9c9ed" opacity=".78"/>
      <path d="M11 255c60-69 112-70 190-26v125H11Z" fill="#354e80" opacity=".86"/>
      <rect x="76" y="17" width="60" height="17" rx="9" fill="#050609"/>
      <path d="M18 65c35-28 70-35 105-22" fill="none" stroke="#fff" strokeWidth="2" opacity=".15"/>
    </g>
  </svg>
}

function App() {
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')

  const visible = useMemo(() => {
    let list = products.filter(p => (category === 'Todos' || p.category === category) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())))
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price)
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price)
    return list
  }, [category, query, sort])
  const count = cart.reduce((n, item) => n + item.qty, 0)
  const total = cart.reduce((n, item) => n + item.price * item.qty, 0)

  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id)
      return found ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...current, { ...product, qty: 1 }]
    })
    setSelected(null)
    setNotice('Produto adicionado à sacola')
    window.setTimeout(() => setNotice(''), 2400)
  }
  function changeQty(id, delta) {
    setCart(current => current.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0))
  }

  return <div className="app">
    <div className="announcement">Especialistas em iPhone. <a href="#catalogo">Conheça os modelos <ArrowUpRight size={12}/></a></div>
    <header className="header">
      <a className="wordmark" href="#" aria-label="CLLE início">clle<span>.</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#catalogo" onClick={() => setMenuOpen(false)}>Loja</a>
        <a href="#categorias" onClick={() => setMenuOpen(false)}>Categorias</a>
        <a href="#ofertas" onClick={() => setMenuOpen(false)}>Ofertas</a>
        <a href="#sobre" onClick={() => setMenuOpen(false)}>Nossa curadoria</a>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e => {setQuery(e.target.value); document.getElementById('catalogo')?.scrollIntoView({behavior:'smooth'})}} placeholder="Buscar produtos"/></label>
        <button className="icon-button bag-button" aria-label="Abrir sacola" onClick={() => setCartOpen(true)}><ShoppingBag size={20}/>{count > 0 && <span className="bag-count">{count}</span>}</button>
        <button className="icon-button mobile-menu" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot"/> CURADORIA CLLE · 2026</span>
          <h1>O próximo nível<br/>da sua <em>conexão.</em></h1>
          <p>Uma curadoria dedicada aos celulares iPhone. Escolha seu modelo e fale com a CLLE para consultar disponibilidade.</p>
          <div className="hero-actions"><a className="button-primary" href="#catalogo">Explorar produtos <ArrowUpRight size={16}/></a><a className="text-link" href="#categorias">Conhecer categorias <ChevronRight size={16}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span></div><span>Uma seleção que acompanha você.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <PhoneRender variant="pro" className="hero-phone-render"/>
          <div className="hero-float"><span className="float-label">DESTAQUE DA SEMANA</span><strong>Design que impressiona.</strong><span>Descubra a seleção CLLE <ArrowUpRight size={13}/></span></div>
          <span className="hero-index">01 / 04</span>
        </div>
      </section>

      <section className="benefits">
        <div><Truck/><span><strong>Atendimento CLLE</strong><small>Consulte condições</small></span></div>
        <div><ShieldCheck/><span><strong>Modelos selecionados</strong><small>Informações claras</small></span></div>
        <div><RotateCcw/><span><strong>Fale com a equipe</strong><small>Tire suas dúvidas</small></span></div>
      </section>

      <section className="category-section" id="categorias">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE POR UNIVERSO</span><h2>O que você procura?</h2></div><p>Encontre o iPhone ideal para você.</p></div>
        <div className="category-list">{categories.slice(1).map(({name, icon: Icon}) => <button key={name} className={category === name ? 'category-item active' : 'category-item'} onClick={() => {setCategory(name); document.getElementById('catalogo')?.scrollIntoView({behavior:'smooth'})}}><span><Icon size={25}/></span><strong>{name}</strong><ArrowUpRight size={15}/></button>)}</div>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="section-heading catalog-heading"><div><span className="eyebrow">A SELEÇÃO CLLE</span><h2>Encontre seu próximo iPhone.</h2></div><div className="catalog-tools"><span>{visible.length} produtos</span><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Ordenar produtos"><option value="featured">Em destaque</option><option value="low">Menor preço</option><option value="high">Maior preço</option></select></div></div>
        <div className="filter-row">{categories.map(({name}) => <button key={name} className={category === name ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory(name)}>{name}</button>)}</div>
        {visible.length ? <div className="product-grid">{visible.map(product => <article className="product-card" key={product.id}>
          <button className="product-image" onClick={() => setSelected(product)} aria-label={'Ver '+product.name}><PhoneRender variant={product.variant}/><span className="product-tag">{product.tag}</span><span className="quick-view">Ver detalhes <ArrowUpRight size={14}/></span></button>
          <div className="product-info"><span className="product-category">{product.category} · {product.color}</span><button className="product-name" onClick={() => setSelected(product)}>{product.name}</button><div className="price-line"><strong>{money(product.price)}</strong>{product.old && <del>{money(product.old)}</del>}</div><div className="product-bottom"><span>consulte condições</span><button onClick={() => addToCart(product)} aria-label={'Adicionar '+product.name+' à sacola'}><Plus size={17}/></button></div></div>
        </article>)}</div> : <div className="empty-state"><Search size={28}/><h3>Nenhum produto encontrado</h3><p>Tente outro termo ou escolha uma categoria diferente.</p><button className="text-link" onClick={() => {setQuery('');setCategory('Todos')}}>Limpar busca</button></div>}
      </section>

      <section className="offer-section" id="ofertas">
        <div className="offer-copy"><span className="eyebrow">SUA PRÓXIMA ESCOLHA</span><h2>Seu próximo iPhone.<br/><em>Uma escolha melhor.</em></h2><p>Consulte os modelos disponíveis e encontre o iPhone que combina com você.</p><a className="button-primary" href="#catalogo" onClick={() => setSort('low')}>Ver ofertas <ArrowUpRight size={16}/></a></div>
        <div className="offer-art"><div className="offer-circle"/><PhoneRender variant="pro" className="offer-phone-render"/><span className="offer-sticker">ESCOLHAS<br/>DA CLLE</span></div>
      </section>

      <section className="editorial" id="sobre"><span className="eyebrow">MENOS EXCESSO. MAIS CRITÉRIO.</span><h2>Só iPhone.<br/><em>Escolha com confiança.</em></h2><p>A CLLE é dedicada a celulares Apple. Consulte disponibilidade, cores e condições diretamente com nossa equipe.</p><a href="#catalogo" className="text-link">Conheça nossa seleção <ArrowUpRight size={16}/></a></section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="wordmark" href="#">clle<span>.</span></a><p>Tecnologia que acompanha<br/>o seu próximo passo.</p><a href="#catalogo" className="back-top">Voltar ao topo ↑</a></div><div className="footer-bottom"><span>© 2026 CLLE. Todos os direitos reservados.</span><span>Catálogo demonstrativo. Consulte disponibilidade e valores.</span><span>Feito para escolher melhor.</span></div></footer>

    {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow">SUA SELEÇÃO</span><h2>Sacola <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X/></button></div>{cart.length ? <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><PhoneRender variant={item.variant}/><div className="cart-item-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><small>Frete e condições calculados na próxima etapa.</small><button className="button-primary checkout" onClick={() => setNotice('Entre em contato com a CLLE para concluir sua compra.')}>Consultar com a CLLE <ArrowUpRight size={16}/></button></div></> : <div className="cart-empty"><ShoppingBag size={34}/><h3>Sua sacola está vazia.</h3><p>Encontre algo que combine com você.</p><button className="button-primary" onClick={() => setCartOpen(false)}>Explorar produtos</button></div>}</aside></div>}

    {selected && <div className="overlay modal-overlay" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="product-modal"><button className="modal-close icon-button" onClick={() => setSelected(null)}><X/></button><div className="modal-image"><PhoneRender variant={selected.variant}/></div><div className="modal-copy"><span className="eyebrow">{selected.category} · {selected.tag}</span><h2>{selected.name}</h2><p>{selected.description}</p><span className="modal-color">Cor: {selected.color}</span><div className="modal-price">{money(selected.price)}{selected.old && <del>{money(selected.old)}</del>}</div><small>Consulte disponibilidade e condições com a equipe CLLE.</small><button className="button-primary modal-add" onClick={() => addToCart(selected)}>Consultar modelo <ShoppingBag size={16}/></button></div></div></div>}
    {notice && <div className="toast"><Check size={16}/>{notice}</div>}
  </div>
}

export default App