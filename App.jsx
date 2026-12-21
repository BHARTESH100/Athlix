import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import { Activity, ArrowRight, ArrowUpRight, Award, Bell, Check, ChevronDown, CircleUserRound, Dumbbell, Filter, Heart, Menu, Search, ShoppingBag, ShoppingCart, Sparkles, Trophy, X, Zap } from 'lucide-react'
import api from './api'

const fallbackSports = [
  { id: 1, name: 'Cricket', slug: 'cricket', category: 'Team sports', icon: '🏏', description: 'Find your game, gear and community.' },
  { id: 2, name: 'Football', slug: 'football', category: 'Team sports', icon: '⚽', description: 'From grassroots to the big stage.' },
  { id: 3, name: 'Badminton', slug: 'badminton', category: 'Racket sports', icon: '🏸', description: 'Play faster. Get better.' },
  { id: 4, name: 'Basketball', slug: 'basketball', category: 'Team sports', icon: '🏀', description: 'Find courts, crews and equipment.' },
  { id: 5, name: 'Tennis', slug: 'tennis', category: 'Racket sports', icon: '🎾', description: 'Everything for your next match.' },
  { id: 6, name: 'Swimming', slug: 'swimming', category: 'Individual sports', icon: '🏊', description: 'Make every lap count.' },
  { id: 7, name: 'Athletics', slug: 'athletics', category: 'Individual sports', icon: '🏃', description: 'Train, compete and progress.' },
  { id: 8, name: 'Chess', slug: 'chess', category: 'Mind sports', icon: '♟️', description: 'Think ahead. Play your move.' },
]
const fallbackProducts = [
  { id: 1, name: 'Pro English Willow Bat', brand: 'STRIKE LAB', sportName: 'Cricket', category: 'Equipment', price: 8499, oldPrice: 9999, imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900', tag: 'Bestseller' },
  { id: 2, name: 'Velocity Match Football', brand: 'FIELDWORK', sportName: 'Football', category: 'Equipment', price: 2199, oldPrice: 2799, imageUrl: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=900', tag: 'Match ready' },
  { id: 3, name: 'Aero Carbon Racket', brand: 'COURT CO.', sportName: 'Badminton', category: 'Equipment', price: 4299, oldPrice: 4999, imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900', tag: 'Lightweight' },
  { id: 4, name: 'Court Elite Basketball', brand: 'NEXT PLAY', sportName: 'Basketball', category: 'Equipment', price: 1899, oldPrice: 2299, imageUrl: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900', tag: 'Top rated' },
]
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0)

function Header({ cartCount, onCart, onLogin }) {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-ink"><Activity size={21} strokeWidth={2.8}/></div>
        <span className="text-xl font-black tracking-tight">sport<span className="text-lime">sphere</span></span>
      </Link>
      <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
        <a href="#sports" className="hover:text-lime">Explore sports</a><a href="#store" className="hover:text-lime">Marketplace</a><a href="#community" className="hover:text-lime">Community</a><a href="#features" className="hover:text-lime">Why SportSphere</a>
      </nav>
      <div className="flex items-center gap-2">
        <button onClick={onLogin} className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10 sm:block">Log in</button>
        <button onClick={onCart} className="relative rounded-full border border-white/15 p-2.5 hover:border-lime/60"><ShoppingBag size={18}/>{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[10px] font-bold text-ink">{cartCount}</span>}</button>
        <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
    {open && <div className="border-t border-white/10 px-5 py-4 md:hidden"><div className="flex flex-col gap-4 text-sm text-slate-300"><a href="#sports" onClick={() => setOpen(false)}>Explore sports</a><a href="#store" onClick={() => setOpen(false)}>Marketplace</a><a href="#community" onClick={() => setOpen(false)}>Community</a><button onClick={onLogin} className="text-left">Log in</button></div></div>}
  </header>
}

function ProductCard({ product, onAdd }) {
  return <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101d2d] transition hover:-translate-y-1 hover:border-lime/40">
    <div className="relative h-52 overflow-hidden bg-[#17283b]">
      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={e => { e.currentTarget.style.display = 'none' }}/>
      <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-lime">{product.tag || product.sportName}</span>
      <button className="absolute right-3 top-3 rounded-full bg-ink/70 p-2 text-white hover:text-lime"><Heart size={16}/></button>
    </div>
    <div className="p-4">
      <p className="text-[10px] font-bold tracking-[.18em] text-lime">{product.brand || product.sportName}</p>
      <h3 className="mt-1 min-h-12 font-semibold text-white">{product.name}</h3>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div><span className="font-bold">{money(product.price)}</span>{product.oldPrice && <span className="ml-2 text-xs text-slate-500 line-through">{money(product.oldPrice)}</span>}</div>
        <button onClick={() => onAdd(product)} className="rounded-full bg-lime px-3 py-2 text-xs font-extrabold text-ink transition hover:bg-white"><ShoppingCart size={14} className="inline mr-1"/> Add</button>
      </div>
    </div>
  </article>
}

function App() {
  const [sports, setSports] = useState(fallbackSports)
  const [products, setProducts] = useState(fallbackProducts)
  const [query, setQuery] = useState('')
  const [activeSport, setActiveSport] = useState('All')
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('sportsphere_cart') || '[]'))
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [auth, setAuth] = useState({ name: '', email: '', password: '' })
  const [notice, setNotice] = useState('')

  useEffect(() => {
    api.get('/sports').then(r => { if (r.data?.length) setSports(r.data) }).catch(() => {})
    api.get('/products').then(r => { if (r.data?.length) setProducts(r.data) }).catch(() => {})
  }, [])
  useEffect(() => { localStorage.setItem('sportsphere_cart', JSON.stringify(cart)) }, [cart])

  const filteredProducts = useMemo(() => products.filter(p => {
    const matchesSport = activeSport === 'All' || (p.sportName || '').toLowerCase() === activeSport.toLowerCase()
    const matchesQuery = `${p.name} ${p.brand || ''} ${p.sportName || ''}`.toLowerCase().includes(query.toLowerCase())
    return matchesSport && matchesQuery
  }), [products, activeSport, query])
  const addToCart = product => {
    setCart(current => {
      const found = current.find(item => item.id === product.id)
      return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
    })
    setNotice(`${product.name} added to your kit`)
    setTimeout(() => setNotice(''), 2400)
  }
  const cartCount = cart.reduce((sum, p) => sum + p.quantity, 0)
  const cartTotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0)
  const submitAuth = async e => {
    e.preventDefault()
    try {
      const path = authMode === 'login' ? '/auth/login' : '/auth/register'
      const { data } = await api.post(path, auth)
      localStorage.setItem('sportsphere_token', data.token)
      setAuthOpen(false); setNotice(`Welcome to SportSphere, ${data.name || 'athlete'}!`)
    } catch (err) {
      setNotice(err.response?.data?.message || 'Could not authenticate. Check the backend and try again.')
    }
    setTimeout(() => setNotice(''), 3500)
  }

  return <div className="min-h-screen bg-ink text-white">
    <Header cartCount={cartCount} onCart={() => setCartOpen(true)} onLogin={() => { setAuthMode('login'); setAuthOpen(true) }}/>
    <main>
      <section className="hero-grid relative overflow-hidden">
        <div className="absolute -right-32 -top-28 h-[520px] w-[520px] rounded-full bg-lime/10 blur-[100px]"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/10 px-3 py-1.5 text-xs font-bold text-lime"><Sparkles size={14}/> INDIA'S ALL-SPORTS DESTINATION</div>
            <h1 className="max-w-2xl text-5xl font-black leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl">Your game.<br/><span className="text-lime">Your world.</span><br/>Your sphere.</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">Discover every sport, gear up with confidence, find your people and make your next move. Everything that moves sport, in one place.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#sports" className="rounded-full bg-lime px-6 py-3.5 text-sm font-extrabold text-ink transition hover:bg-white">Explore sports <ArrowUpRight className="ml-2 inline" size={17}/></a><a href="#store" className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold hover:border-lime/50">Shop equipment</a></div>
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-6"><div><p className="text-2xl font-black">20<span className="text-lime">+</span></p><p className="text-xs text-slate-500">Sports to explore</p></div><div><p className="text-2xl font-black">One<span className="text-lime">.</span></p><p className="text-xs text-slate-500">Connected community</p></div><div><p className="text-2xl font-black">∞</p><p className="text-xs text-slate-500">Ways to play</p></div></div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-lime/20 to-cyan-400/10 blur-2xl"/>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#142337] p-2 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1461896836934- Cue?auto=format&fit=crop&w=1200&q=85" onError={e => e.currentTarget.src='https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200'} alt="Athlete running on a track" className="h-[440px] w-full rounded-[1.5rem] object-cover"/>
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-ink/75 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between"><div><p className="text-xs font-bold tracking-widest text-lime">BUILT FOR EVERY ATHLETE</p><p className="mt-1 text-lg font-extrabold">Find your next playing field.</p></div><div className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink"><Zap/></div></div>
              </div>
            </div>
            <div className="absolute -left-5 top-14 rounded-2xl border border-white/10 bg-[#17283b] p-3 shadow-xl"><Trophy className="text-lime" size={20}/><p className="mt-1 text-xs font-bold">Play. Progress. Win.</p></div>
          </div>
        </div>
      </section>

      <section id="sports" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">FIND YOUR PLAY</p><h2 className="section-title">A sport for <span className="text-lime">every spirit.</span></h2><p className="mt-3 text-sm text-slate-400">Explore the games you love — and the ones you haven't tried yet.</p></div><a href="#store" className="text-sm font-bold text-lime">Explore gear <ArrowRight className="ml-1 inline" size={16}/></a></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {sports.map((sport, i) => <button key={sport.id || sport.slug} onClick={() => { setActiveSport(sport.name); document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' }) }} className="sport-tile group text-left">
            <div className="flex items-start justify-between"><span className="text-3xl">{sport.icon || ['🏅','⚽','🏸','🏀'][i % 4]}</span><ArrowUpRight size={17} className="text-slate-600 transition group-hover:text-lime"/></div>
            <h3 className="mt-7 font-extrabold">{sport.name}</h3><p className="mt-1 text-xs text-slate-500">{sport.category || 'Discover and play'}</p>
          </button>)}
        </div>
      </section>

      <section id="store" className="bg-[#0b1726] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">THE GEAR ROOM</p><h2 className="section-title">Gear up. <span className="text-lime">Go further.</span></h2><p className="mt-3 text-sm text-slate-400">Handpicked essentials for your next big moment.</p></div><div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row"><div className="relative"><Search size={16} className="absolute left-3 top-3 text-slate-500"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search equipment..." className="field pl-9"/></div><select value={activeSport} onChange={e => setActiveSport(e.target.value)} className="field"><option>All</option>{sports.map(s => <option key={s.id || s.slug}>{s.name}</option>)}</select></div></div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filteredProducts.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart}/>)}</div>
          {filteredProducts.length === 0 && <div className="py-16 text-center text-slate-400">No products found. Try another sport or search.</div>}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-2xl"><p className="eyebrow">MORE THAN A MARKETPLACE</p><h2 className="section-title">Everything around <span className="text-lime">the game.</span></h2><p className="mt-3 text-sm leading-6 text-slate-400">A connected ecosystem that helps you discover, learn, compete and belong.</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[{icon:<CircleUserRound/>,title:'Your sports identity',desc:'Build a player profile, showcase achievements and keep your sporting journey together.'},{icon:<Trophy/>,title:'Compete & connect',desc:'Discover tournaments, find teammates and meet the people who share your passion.'},{icon:<Sparkles/>,title:'Smarter sports choices',desc:'Get guided equipment recommendations and discover training opportunities.'}].map((f,i)=><div key={f.title} className="feature-card"><div className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-lime">{f.icon}</div><h3 className="text-lg font-extrabold">{f.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{f.desc}</p><span className="mt-7 inline-flex text-xs font-bold text-lime">EXPLORE FEATURE <ArrowUpRight size={14} className="ml-1"/></span></div>)}
        </div>
      </section>

      <section id="community" className="px-5 pb-20 lg:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-lime p-8 text-ink sm:p-12 lg:flex lg:items-center lg:justify-between"><div><p className="text-xs font-black tracking-[.2em]">YOUR NEXT CHAPTER STARTS HERE</p><h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">Find your people. Find your game.</h2><p className="mt-3 max-w-lg text-sm text-ink/70">Sport is better together. Be part of a community built around the love of play.</p></div><button onClick={() => { setAuthMode('register'); setAuthOpen(true) }} className="mt-8 rounded-full bg-ink px-6 py-4 text-sm font-extrabold text-white hover:bg-[#1c3045] lg:mt-0">Join the community <ArrowRight className="ml-2 inline" size={17}/></button></div></section>
    </main>
    <footer className="border-t border-white/10 px-5 py-8 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-slate-500 sm:flex-row"><span>© 2026 SportSphere. Every sport. One world.</span><span>Made for the love of the game · India</span></div></footer>

    {notice && <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-lime/30 bg-[#142337] px-5 py-3 text-sm font-semibold shadow-xl">{notice}</div>}
    {cartOpen && <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setCartOpen(false)}><aside onClick={e => e.stopPropagation()} className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0c1928] p-6"><div className="flex items-center justify-between"><h2 className="text-xl font-black">Your kit <span className="text-lime">({cartCount})</span></h2><button onClick={() => setCartOpen(false)}><X/></button></div><div className="mt-6 flex-1 space-y-3 overflow-auto">{cart.length ? cart.map(item => <div key={item.id} className="flex gap-3 rounded-xl bg-white/5 p-3"><img src={item.imageUrl} className="h-16 w-16 rounded-lg object-cover" alt=""/><div className="flex-1"><p className="text-sm font-bold">{item.name}</p><p className="mt-1 text-xs text-slate-400">{money(item.price)} · Qty {item.quantity}</p><button className="mt-2 text-xs text-red-300" onClick={() => setCart(c => c.filter(x => x.id !== item.id))}>Remove</button></div></div>) : <p className="py-10 text-center text-sm text-slate-500">Your kit is waiting for its first pick.</p>}</div><div className="border-t border-white/10 pt-5"><div className="mb-4 flex justify-between"><span className="text-slate-400">Subtotal</span><b>{money(cartTotal)}</b></div><button disabled={!cart.length} onClick={() => setNotice('Checkout module is the next integration step.')} className="w-full rounded-full bg-lime py-3 font-extrabold text-ink disabled:opacity-40">Continue to checkout</button></div></aside></div>}
    {authOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={() => setAuthOpen(false)}><form onSubmit={submitAuth} onClick={e => e.stopPropagation()} className="w-full max-w-md rounded-3xl border border-white/10 bg-[#102033] p-7 shadow-2xl"><div className="flex items-center justify-between"><div><p className="eyebrow">WELCOME TO THE SPHERE</p><h2 className="mt-2 text-2xl font-black">{authMode === 'login' ? 'Good to see you.' : 'Join the movement.'}</h2></div><button type="button" onClick={() => setAuthOpen(false)}><X/></button></div>{authMode === 'register' && <input required value={auth.name} onChange={e => setAuth({...auth,name:e.target.value})} placeholder="Full name" className="field mt-6 w-full"/>}<input required type="email" value={auth.email} onChange={e => setAuth({...auth,email:e.target.value})} placeholder="Email address" className="field mt-3 w-full"/><input required minLength="8" type="password" value={auth.password} onChange={e => setAuth({...auth,password:e.target.value})} placeholder="Password (min 8 characters)" className="field mt-3 w-full"/><button className="mt-5 w-full rounded-full bg-lime py-3 font-extrabold text-ink">{authMode === 'login' ? 'Log in' : 'Create account'}</button><p className="mt-5 text-center text-sm text-slate-400">{authMode === 'login' ? 'New to SportSphere?' : 'Already a member?'} <button type="button" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="font-bold text-lime">{authMode === 'login' ? 'Create account' : 'Log in'}</button></p></form></div>}
  </div>
}

export default App
