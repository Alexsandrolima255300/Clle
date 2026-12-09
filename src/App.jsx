import { useMemo, useState } from 'react'
import { Search, ShoppingBag, Menu, X, ArrowUpRight, ChevronRight, Headphones, Laptop, Smartphone, Watch, Gamepad2, SlidersHorizontal, Plus, Minus, Check, Truck, ShieldCheck, RotateCcw } from 'lucide-react'

const products = [
  { id: 1, name: 'iPhone 16 Pro', category: 'Smartphones', price: 7899, old: 8999, tag: 'Mais procurado', color: 'Desert Titanium', image: 'https://images.unsplash.com/photo-1726769039112-6f0c5d6d1a2d?auto=format&fit=crop&w=1000&q=85', description: 'Desempenho profissional, câmera avançada e acabamento em titânio.' },
  { id: 2, name: 'MacBook Air 15”', category: 'Notebooks', price: 10499, old: 11999, tag: 'Leve e potente', color: 'Midnight', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85', description: 'Um notebook fino, leve e pronto para acompanhar seu ritmo.' },
  { id: 3, name: 'Sony WH-1000XM5', category: 'Áudio', price: 2199, old: 2699, tag: 'Oferta especial', color: 'Black', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=85', description: 'Cancelamento de ruído inteligente e som imersivo.' },
  { id: 4, name: 'Apple Watch Series 10', category: 'Wearables', price: 3299, old: 3799, tag: 'Novidade', color: 'Jet Black', image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=1000&q=85', description: 'Saúde, atividade e conectividade no seu pulso.' },
  { id: 5, name: 'Galaxy S25 Ultra', category: 'Smartphones', price: 7299, old: 8299, tag: 'Alta performance', color: 'Titanium Gray', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=85', description: 'Tela ampla, recursos inteligentes e câmeras de alto nível.' },
  { id: 6, name: 'JBL Flip 6', category: 'Áudio', price: 699, old: 899, tag: 'Compacta e potente', color: 'Black', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85', description: 'Som marcante para levar com você para qualquer lugar.' },
  { id: 7, name: 'PlayStation 5 Slim', category: 'Games', price: 3599, old: 3999, tag: 'Para jogar mais', color: 'White', image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1000&q=85', description: 'Entre em mundos incríveis com uma experiência de nova geração.' },
  { id: 8, name: 'Dell XPS 13', category: 'Notebooks', price: 8999, old: 9999, tag: 'Escolha premium', color: 'Platinum', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85', description: 'Design refinado e produtividade em qualquer lugar.' }
]
const categories = [
  { name: 'Todos', icon: SlidersHorizontal },
  { name: 'Smartphones', icon: Smartphone },
  { name: 'Notebooks', icon: Laptop },
  { name: 'Áudio', icon: Headphones },
  { name: 'Wearables', icon: Watch },
  { name: 'Games', icon: Gamepad2 }
]
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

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
    <div className="announcement">Tecnologia escolhida com cuidado. <a href="#catalogo">Descubra a seleção <ArrowUpRight size={12}/></a></div>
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
          <p>Produtos que fazem sentido para o seu dia. Tecnologia, design e desempenho em uma seleção feita para você.</p>
          <div className="hero-actions"><a className="button-primary" href="#catalogo">Explorar produtos <ArrowUpRight size={16}/></a><a className="text-link" href="#categorias">Conhecer categorias <ChevronRight size={16}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span></div><span>Uma seleção que acompanha você.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=90" alt="Smartphone premium em destaque"/>
          <div className="hero-float"><span className="float-label">DESTAQUE DA SEMANA</span><strong>Design que impressiona.</strong><span>Descubra a seleção CLLE <ArrowUpRight size={13}/></span></div>
          <span className="hero-index">01 / 04</span>
        </div>
      </section>

      <section className="benefits">
        <div><Truck/><span><strong>Entrega acompanhada</strong><small>Do pedido até sua porta</small></span></div>
        <div><ShieldCheck/><span><strong>Compra com segurança</strong><small>Seus dados protegidos</small></span></div>
        <div><RotateCcw/><span><strong>Suporte de verdade</strong><small>Estamos aqui para ajudar</small></span></div>
      </section>

      <section className="category-section" id="categorias">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE POR UNIVERSO</span><h2>O que você procura?</h2></div><p>Encontre a tecnologia certa<br/>para cada parte da sua rotina.</p></div>
        <div className="category-list">{categories.slice(1).map(({name, icon: Icon}) => <button key={name} className={category === name ? 'category-item active' : 'category-item'} onClick={() => {setCategory(name); document.getElementById('catalogo')?.scrollIntoView({behavior:'smooth'})}}><span><Icon size={25}/></span><strong>{name}</strong><ArrowUpRight size={15}/></button>)}</div>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="section-heading catalog-heading"><div><span className="eyebrow">A SELEÇÃO CLLE</span><h2>Escolhas que valem a pena.</h2></div><div className="catalog-tools"><span>{visible.length} produtos</span><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Ordenar produtos"><option value="featured">Em destaque</option><option value="low">Menor preço</option><option value="high">Maior preço</option></select></div></div>
        <div className="filter-row">{categories.map(({name}) => <button key={name} className={category === name ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory(name)}>{name}</button>)}</div>
        {visible.length ? <div className="product-grid">{visible.map(product => <article className="product-card" key={product.id}>
          <button className="product-image" onClick={() => setSelected(product)} aria-label={'Ver '+product.name}><img src={product.image} alt={product.name} loading="lazy"/><span className="product-tag">{product.tag}</span><span className="quick-view">Ver detalhes <ArrowUpRight size={14}/></span></button>
          <div className="product-info"><span className="product-category">{product.category} · {product.color}</span><button className="product-name" onClick={() => setSelected(product)}>{product.name}</button><div className="price-line"><strong>{money(product.price)}</strong>{product.old && <del>{money(product.old)}</del>}</div><div className="product-bottom"><span>ou em até 10x</span><button onClick={() => addToCart(product)} aria-label={'Adicionar '+product.name+' à sacola'}><Plus size={17}/></button></div></div>
        </article>)}</div> : <div className="empty-state"><Search size={28}/><h3>Nenhum produto encontrado</h3><p>Tente outro termo ou escolha uma categoria diferente.</p><button className="text-link" onClick={() => {setQuery('');setCategory('Todos')}}>Limpar busca</button></div>}
      </section>

      <section className="offer-section" id="ofertas">
        <div className="offer-copy"><span className="eyebrow">BONS MOMENTOS, BOAS ESCOLHAS</span><h2>Mais tecnologia.<br/><em>Melhor momento.</em></h2><p>Encontre oportunidades selecionadas para levar sua experiência mais longe.</p><a className="button-primary" href="#catalogo" onClick={() => setSort('low')}>Ver ofertas <ArrowUpRight size={16}/></a></div>
        <div className="offer-art"><div className="offer-circle"/><img src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85" alt="Smartphone em destaque"/><span className="offer-sticker">ESCOLHAS<br/>DA CLLE</span></div>
      </section>

      <section className="editorial" id="sobre"><span className="eyebrow">MENOS EXCESSO. MAIS CRITÉRIO.</span><h2>Não é sobre ter tudo.<br/><em>É sobre escolher bem.</em></h2><p>A CLLE nasce para simplificar sua escolha. Reunimos produtos desejados, informações claras e uma experiência de compra sem complicação.</p><a href="#catalogo" className="text-link">Conheça nossa seleção <ArrowUpRight size={16}/></a></section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="wordmark" href="#">clle<span>.</span></a><p>Tecnologia que acompanha<br/>o seu próximo passo.</p><a href="#catalogo" className="back-top">Voltar ao topo ↑</a></div><div className="footer-bottom"><span>© 2026 CLLE. Todos os direitos reservados.</span><span>Preços e produtos ilustrativos nesta versão de demonstração.</span><span>Feito para escolher melhor.</span></div></footer>

    {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow">SUA SELEÇÃO</span><h2>Sacola <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X/></button></div>{cart.length ? <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt=""/><div className="cart-item-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><small>Frete e condições calculados na próxima etapa.</small><button className="button-primary checkout" onClick={() => setNotice('Checkout será conectado na próxima etapa.')}>Continuar compra <ArrowUpRight size={16}/></button></div></> : <div className="cart-empty"><ShoppingBag size={34}/><h3>Sua sacola está vazia.</h3><p>Encontre algo que combine com você.</p><button className="button-primary" onClick={() => setCartOpen(false)}>Explorar produtos</button></div>}</aside></div>}

    {selected && <div className="overlay modal-overlay" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="product-modal"><button className="modal-close icon-button" onClick={() => setSelected(null)}><X/></button><div className="modal-image"><img src={selected.image} alt={selected.name}/></div><div className="modal-copy"><span className="eyebrow">{selected.category} · {selected.tag}</span><h2>{selected.name}</h2><p>{selected.description}</p><span className="modal-color">Cor: {selected.color}</span><div className="modal-price">{money(selected.price)}{selected.old && <del>{money(selected.old)}</del>}</div><small>Condições de pagamento demonstrativas.</small><button className="button-primary modal-add" onClick={() => addToCart(selected)}>Adicionar à sacola <ShoppingBag size={16}/></button></div></div></div>}
    {notice && <div className="toast"><Check size={16}/>{notice}</div>}
  </div>
}

export default App