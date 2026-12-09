import { useMemo, useRef, useState } from 'react'
import { Search, ShoppingBag, Menu, X, ArrowUpRight, ChevronRight, ChevronLeft, Smartphone, Sparkles, Crown, History, LayoutGrid, Plus, Minus, Check, Truck, ShieldCheck, RotateCcw, MessageCircle, Scale, CreditCard, Headphones, Cable, BatteryCharging, Shield } from 'lucide-react'

const products = [
  { id: 1, name: 'iPhone 17 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', group: 'pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 2, name: 'iPhone 17 Pro', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', group: 'pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 3, name: 'iPhone 17', category: 'iPhone', price: 0, old: null, tag: 'Nova geração', group: 'novo', color: 'Azul', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 4, name: 'iPhone 16 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', group: 'pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 5, name: 'iPhone 16 Pro', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', group: 'pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 6, name: 'iPhone 16', category: 'iPhone', price: 0, old: null, tag: 'Escolha versátil', group: 'novo', color: 'Ultramarino', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 7, name: 'iPhone 15 Pro Max', category: 'iPhone', price: 0, old: null, tag: 'Linha Pro', group: 'pro', color: 'Titânio', variant: 'pro', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 8, name: 'iPhone 15', category: 'iPhone', price: 0, old: null, tag: 'Clássico', group: 'classico', color: 'Preto', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 9, name: 'iPhone 14', category: 'iPhone', price: 0, old: null, tag: 'Clássico', group: 'classico', color: 'Meia-noite', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' },
  { id: 10, name: 'iPhone 13', category: 'iPhone', price: 0, old: null, tag: 'Clássico', group: 'classico', color: 'Meia-noite', variant: 'standard', description: 'Modelo demonstrativo. Consulte disponibilidade e preço.' }
]
const strip = [
  { id: 'todos', name: 'Todos', icon: LayoutGrid },
  { id: 'novo', name: 'Nova geração', icon: Sparkles },
  { id: 'pro', name: 'Linha Pro', icon: Crown },
  { id: 'classico', name: 'Clássicos', icon: History },
  { id: 'iphone', name: 'iPhone', icon: Smartphone }
]
const money = value => value > 0 ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }) : 'Consulte'

function PhoneRender({ variant = 'standard', className = '' }) {
  const pro = variant === 'pro'
  return <svg className={`phone-render ${className}`} viewBox="0 0 520 390" role="img" aria-label="Renderização ilustrativa de iPhone">
    <defs>
      <linearGradient id="phone-metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f7f7f8"/><stop offset=".35" stopColor="#8b8d94"/><stop offset=".62" stopColor="#25272d"/><stop offset="1" stopColor="#d8d9dc"/></linearGradient>
      <linearGradient id="phone-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0b1020"/><stop offset=".48" stopColor="#526a9a"/><stop offset="1" stopColor="#b4c7ef"/></linearGradient>
      <linearGradient id="phone-back" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#343943"/><stop offset=".55" stopColor="#11151d"/><stop offset="1" stopColor="#687080"/></linearGradient>
    </defs>
    <g transform="translate(105 24) rotate(-13 120 165)">
      <rect x="16" y="8" width="220" height="350" rx="35" fill="url(#phone-metal)"/>
      <rect x="21" y="13" width="210" height="340" rx="31" fill="url(#phone-back)" stroke="#aeb2bc" strokeWidth="1.5"/>
      <rect x="35" y="27" width={pro ? 112 : 72} height={pro ? 112 : 72} rx="23" fill="#252a34" stroke="#858b98" strokeWidth="2"/>
      {(pro ? [[64,57],[116,57],[64,109]] : [[70,62],[105,98]]).map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="20" fill="#080b11" stroke="#aab2c0" strokeWidth="4"/><circle cx={cx} cy={cy} r="12" fill="#18283e"/><circle cx={cx-4} cy={cy-5} r="4" fill="#7898c8" opacity=".8"/></g>)}
      <circle cx="137" cy="112" r="7" fill="#e8eaf0"/>
    </g>
    <g transform="translate(222 18) rotate(9 105 175)">
      <rect x="0" y="0" width="212" height="365" rx="37" fill="url(#phone-metal)"/>
      <rect x="5" y="5" width="202" height="355" rx="33" fill="#090b10"/>
      <rect x="11" y="11" width="190" height="343" rx="29" fill="url(#phone-screen)"/>
      <path d="M11 215c52-74 100-87 190-28v167H11Z" fill="#b9c9ed" opacity=".78"/>
      <path d="M11 255c60-69 112-70 190-26v125H11Z" fill="#354e80" opacity=".86"/>
      <rect x="76" y="17" width="60" height="17" rx="9" fill="#050609"/>
    </g>
  </svg>
}

function SectionHead({ title, accent, linkText, href }) {
  return <div className="store-section-head">
    <h2>{title} <span>{accent}</span></h2>
    {linkText && <a className="text-link" href={href}>{linkText} <ChevronRight size={14}/></a>}
  </div>
}

function App() {
  const [group, setGroup] = useState('todos')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const railRef = useRef(null)

  const visible = useMemo(() => {
    let list = products.filter(p =>
      (group === 'todos' || group === 'iphone' || p.group === group) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) || p.tag.toLowerCase().includes(query.toLowerCase())))
    if (sort === 'name') list = [...list].sort((a,b) => a.name.localeCompare(b.name))
    if (sort === 'new') list = [...list].sort((a,b) => a.id - b.id)
    return list
  }, [group, query, sort])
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
  function goCatalog(id) {
    setGroup(id)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }
  function scrollRail(dir) {
    railRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  }

  return <div className="app store">
    <header className="header">
      <a className="wordmark" href="#" aria-label="CLLE início">clle<span>.</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#novidades" onClick={() => setMenuOpen(false)}>Novidades</a>
        <a href="#catalogo" onClick={() => setMenuOpen(false)}>iPhone</a>
        <a href="#ajuda" onClick={() => setMenuOpen(false)}>Ajuda para comprar</a>
        <a href="#acessorios" onClick={() => setMenuOpen(false)}>Acessórios</a>
        <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre a CLLE</a>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} onFocus={() => document.getElementById('catalogo')?.scrollIntoView({behavior:'smooth'})} placeholder="Buscar na loja" aria-label="Buscar produtos"/></label>
        <button className="icon-button bag-button" aria-label="Abrir sacola" onClick={() => setCartOpen(true)}><ShoppingBag size={19}/>{count > 0 && <span className="bag-count">{count}</span>}</button>
        <button className="icon-button mobile-menu" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </header>

    <main>
      <section className="store-head">
        <h1>Loja. <span>Seu próximo iPhone está aqui.</span></h1>
        <div className="store-help">
          <div className="store-help-row">
            <span className="help-avatar"><MessageCircle size={18}/></span>
            <div><strong>Precisa de ajuda para escolher?</strong><a href="#ajuda">Fale com a equipe CLLE <ChevronRight size={12}/></a></div>
          </div>
          <div className="store-help-row">
            <span className="help-avatar"><Truck size={18}/></span>
            <div><strong>Consulte disponibilidade</strong><a href="#catalogo">Veja os modelos <ChevronRight size={12}/></a></div>
          </div>
        </div>
      </section>

      <nav className="category-strip" aria-label="Categorias">
        {strip.map(({ id, name, icon: Icon }) => <button key={id} className={group === id ? 'strip-item active' : 'strip-item'} onClick={() => goCatalog(id)}>
          <span className="strip-icon"><Icon size={30} strokeWidth={1.4}/></span><span>{name}</span>
        </button>)}
      </nav>

      <section className="store-section" id="novidades">
        <SectionHead title="As novidades." accent="Veja o que chegou." linkText="Ver todos os modelos" href="#catalogo"/>
        <div className="rail-wrap">
          <div className="rail" ref={railRef}>
            {products.slice(0, 6).map(product => <article className="novidade-card" key={product.id}>
              <span className="launch-label">{product.tag}</span>
              <h3>{product.name}</h3>
              <p>Consulte disponibilidade e condições com a CLLE.</p>
              <button className="novidade-media" onClick={() => setSelected(product)} aria-label={'Ver ' + product.name}><PhoneRender variant={product.variant}/></button>
              <div className="novidade-foot"><strong>{money(product.price)}</strong><button className="pill-blue" onClick={() => addToCart(product)}>Comprar</button></div>
            </article>)}
          </div>
          <div className="rail-controls">
            <button aria-label="Anterior" onClick={() => scrollRail(-1)}><ChevronLeft size={18}/></button>
            <button aria-label="Próximo" onClick={() => scrollRail(1)}><ChevronRight size={18}/></button>
          </div>
        </div>
      </section>

      <section className="store-section" id="ajuda">
        <SectionHead title="Ajuda para comprar." accent="Do seu jeito."/>
        <div className="help-grid">
          <article className="help-card">
            <MessageCircle size={28} strokeWidth={1.5}/>
            <h3>Converse com quem entende</h3>
            <p>Conte como você usa o celular e a equipe CLLE indica o modelo que combina com a sua rotina.</p>
            <a className="text-link" href="#catalogo">Começar agora <ChevronRight size={14}/></a>
          </article>
          <article className="help-card">
            <Scale size={28} strokeWidth={1.5}/>
            <h3>Compare os modelos</h3>
            <p>Da nova geração aos clássicos: veja a seleção completa e escolha sem pressa.</p>
            <a className="text-link" href="#catalogo">Ver o catálogo <ChevronRight size={14}/></a>
          </article>
          <article className="help-card">
            <CreditCard size={28} strokeWidth={1.5}/>
            <h3>Condições claras</h3>
            <p>Preço e disponibilidade são consultados direto com a CLLE, sem letra miúda.</p>
            <a className="text-link" href="#sobre">Como funciona <ChevronRight size={14}/></a>
          </article>
        </div>
      </section>

      <section className="store-section catalog-section" id="catalogo">
        <SectionHead title="iPhone." accent="Encontre o seu."/>
        <div className="catalog-bar">
          <div className="filter-row">{strip.map(({ id, name }) => <button key={id} className={group === id ? 'filter-chip selected' : 'filter-chip'} onClick={() => setGroup(id)}>{name}</button>)}</div>
          <div className="catalog-tools"><span>{visible.length} modelos</span><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Ordenar produtos"><option value="featured">Em destaque</option><option value="new">Mais recentes</option><option value="name">Nome</option></select></div>
        </div>
        {visible.length ? <div className="product-grid">{visible.map(product => <article className="product-card" key={product.id}>
          <button className="product-image" onClick={() => setSelected(product)} aria-label={'Ver ' + product.name}><PhoneRender variant={product.variant}/></button>
          <span className="launch-label">{product.tag}</span>
          <button className="product-name" onClick={() => setSelected(product)}>{product.name}</button>
          <span className="product-category">{product.category} · {product.color}</span>
          <div className="product-bottom"><strong>{money(product.price)}</strong><button className="pill-blue" onClick={() => addToCart(product)}>Comprar</button></div>
        </article>)}</div> : <div className="empty-state"><Search size={28}/><h3>Nenhum modelo encontrado</h3><p>Tente outro termo ou escolha uma categoria diferente.</p><button className="text-link" onClick={() => { setQuery(''); setGroup('todos') }}>Limpar busca</button></div>}
      </section>

      <section className="store-section" id="acessorios">
        <SectionHead title="Acessórios." accent="Complete seu iPhone."/>
        <div className="help-grid">
          <article className="help-card accessory"><Shield size={28} strokeWidth={1.5}/><h3>Capas e proteção</h3><p>Consulte opções para o seu modelo.</p><strong>Consulte</strong></article>
          <article className="help-card accessory"><BatteryCharging size={28} strokeWidth={1.5}/><h3>Carregadores</h3><p>Consulte opções para o seu modelo.</p><strong>Consulte</strong></article>
          <article className="help-card accessory"><Headphones size={28} strokeWidth={1.5}/><h3>Áudio</h3><p>Consulte opções para o seu modelo.</p><strong>Consulte</strong></article>
          <article className="help-card accessory"><Cable size={28} strokeWidth={1.5}/><h3>Cabos</h3><p>Consulte opções para o seu modelo.</p><strong>Consulte</strong></article>
        </div>
      </section>

      <section className="store-section" id="sobre">
        <SectionHead title="A CLLE." accent="Menos excesso. Mais critério."/>
        <div className="help-grid">
          <article className="help-card"><Truck size={28} strokeWidth={1.5}/><h3>Atendimento CLLE</h3><p>Consulte condições e disponibilidade direto com a equipe.</p></article>
          <article className="help-card"><ShieldCheck size={28} strokeWidth={1.5}/><h3>Modelos selecionados</h3><p>Uma curadoria dedicada a iPhone, com informações claras.</p></article>
          <article className="help-card"><RotateCcw size={28} strokeWidth={1.5}/><h3>Tire suas dúvidas</h3><p>Fale com a equipe antes de decidir. Sem pressa e sem pressão.</p></article>
        </div>
      </section>
    </main>

    <footer className="footer">
      <p className="footer-note">Catálogo demonstrativo da CLLE. Preços e disponibilidade devem ser consultados com a equipe. As imagens são renderizações ilustrativas.</p>
      <div className="footer-cols">
        <div><strong>Comprar</strong><a href="#novidades">Novidades</a><a href="#catalogo">iPhone</a><a href="#acessorios">Acessórios</a></div>
        <div><strong>Ajuda</strong><a href="#ajuda">Ajuda para comprar</a><a href="#sobre">Sobre a CLLE</a></div>
        <div><strong>CLLE</strong><a href="#">Início</a><a href="#catalogo">Catálogo</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 CLLE. Todos os direitos reservados.</span><span>Feito para escolher melhor.</span></div>
    </footer>

    {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow">SUA SELEÇÃO</span><h2>Sacola <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X/></button></div>{cart.length ? <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><PhoneRender variant={item.variant}/><div className="cart-item-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQty(item.id,-1)} aria-label="Diminuir"><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id,1)} aria-label="Aumentar"><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><small>Condições consultadas com a equipe CLLE.</small><button className="button-primary checkout" onClick={() => setNotice('Entre em contato com a CLLE para concluir sua compra.')}>Consultar com a CLLE <ArrowUpRight size={16}/></button></div></> : <div className="cart-empty"><ShoppingBag size={34}/><h3>Sua sacola está vazia.</h3><p>Encontre algo que combine com você.</p><button className="button-primary" onClick={() => setCartOpen(false)}>Explorar produtos</button></div>}</aside></div>}

    {selected && <div className="overlay modal-overlay" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="product-modal"><button className="modal-close icon-button" onClick={() => setSelected(null)} aria-label="Fechar"><X/></button><div className="modal-image"><PhoneRender variant={selected.variant}/></div><div className="modal-copy"><span className="launch-label">{selected.tag}</span><h2>{selected.name}</h2><p>{selected.description}</p><span className="modal-color">Cor: {selected.color}</span><div className="modal-price">{money(selected.price)}</div><small>Consulte disponibilidade e condições com a equipe CLLE.</small><button className="button-primary modal-add" onClick={() => addToCart(selected)}>Adicionar à sacola <ShoppingBag size={16}/></button></div></div></div>}
    {notice && <div className="toast"><Check size={16}/>{notice}</div>}
  </div>
}

export default App
