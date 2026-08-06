import { useState, useEffect } from "react"
import { ArrowRight, Star, ShoppingCart, Heart, Zap, Shield, Truck, RotateCcw, ChevronLeft, ChevronRight, Play } from "lucide-react"
import { products } from "../../data/mockData"

interface Props {
  onNavigate: (page: string) => void
  onAddToCart: (id: string) => void
}

const categories = [
  { name: "Electronics", icon: "💻", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop&auto=format", count: 248 },
  { name: "Audio", icon: "🎧", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format", count: 124 },
  { name: "Phones", icon: "📱", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop&auto=format", count: 96 },
  { name: "Laptops", icon: "🖥️", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&auto=format", count: 87 },
  { name: "Wearables", icon: "⌚", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&auto=format", count: 63 },
  { name: "Gaming", icon: "🎮", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop&auto=format", count: 152 },
]

const reviews = [
  { name: "Sarah Chen", rating: 5, text: "Kinbo transformed our shopping experience. The product quality is exceptional and delivery was faster than expected. Highly recommend!", role: "Verified Buyer", avatar: "SC" },
  { name: "Marcus Johnson", rating: 5, text: "Incredible selection and the customer support is world-class. I've been shopping here for 2 years and never had a bad experience.", role: "VIP Member", avatar: "MJ" },
  { name: "Emma Williams", rating: 5, text: "The UI is so clean and intuitive. Found exactly what I needed in seconds. The checkout process is seamless. Will definitely come back.", role: "Verified Buyer", avatar: "EW" },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12} className={i <= rating ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />
      ))}
    </div>
  )
}

function ProductCard({ product, onNavigate, onAddToCart }: { product: typeof products[0]; onNavigate: (p: string) => void; onAddToCart: (id: string) => void }) {
  const [liked, setLiked] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    onAddToCart(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div onClick={() => onNavigate("product-detail")} className="group cursor-pointer bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden hover:border-indigo-500/30 hover:bg-zinc-900 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-zinc-950">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {product.isFlashSale && product.originalPrice && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </div>
        )}
        {product.isTrending && (
          <div className="absolute top-3 left-3 bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg">TRENDING</div>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
          className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-black/60"
        >
          <Heart size={14} className={liked ? "fill-red-500 text-red-500" : "text-white"} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-zinc-500 mb-1 font-medium">{product.brand}</p>
        <h3 className="text-sm font-semibold text-zinc-100 mb-2 truncate">{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={Math.floor(product.rating)} />
          <span className="text-[11px] text-zinc-500">({product.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-zinc-50">${product.price.toLocaleString()}</span>
            {product.originalPrice && <span className="ml-1.5 text-xs text-zinc-600 line-through">${product.originalPrice}</span>}
          </div>
          <button onClick={handleAdd} className={`h-8 px-3 rounded-xl text-xs font-semibold transition-all ${added ? "bg-green-500 text-white" : "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white"}`}>
            {added ? "Added!" : <span className="flex items-center gap-1"><ShoppingCart size={12} />Add</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function LandingPage({ onNavigate, onAddToCart }: Props) {
  const [countdown, setCountdown] = useState({ h: 4, m: 23, s: 47 })
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev
        s -= 1
        if (s < 0) { s = 59; m -= 1 }
        if (m < 0) { m = 59; h -= 1 }
        if (h < 0) { h = 4; m = 59; s = 59 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const flashSaleProducts = products.filter(p => p.isFlashSale)
  const trendingProducts = products.filter(p => p.isTrending)
  const bestSellers = products.filter(p => p.isBestSeller)

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Ambient glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-[80px]" />
          {/* Grid */}
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 text-sm text-indigo-400 font-medium mb-6">
              <Zap size={14} className="fill-indigo-400" />
              Flash Sale — Up to 40% off today only
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-6">
              <span className="text-zinc-50">The Future</span><br />
              <span className="text-zinc-50">of Commerce</span><br />
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">is Here.</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Discover 50,000+ premium products from the world's best brands. Curated just for you, delivered to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button onClick={() => onNavigate("catalog")} className="flex items-center justify-center gap-2 h-12 px-8 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40">
                Shop Now <ArrowRight size={16} />
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-8 bg-white/5 hover:bg-white/10 text-zinc-100 font-semibold rounded-2xl border border-white/10 transition-all">
                <Play size={15} fill="currentColor" /> Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-12 justify-center lg:justify-start">
              {[["50K+", "Products"], ["2M+", "Customers"], ["98%", "Satisfaction"], ["$500M+", "Revenue"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-2xl font-black text-zinc-50">{n}</p>
                  <p className="text-xs text-zinc-500 font-medium">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero product collage */}
          <div className="flex-1 relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 rounded-[40px] blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4 p-4">
                {products.slice(0, 4).map((p, i) => (
                  <div key={p.id} onClick={() => onNavigate("product-detail")} className={`cursor-pointer bg-zinc-900 border border-white/[0.06] rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all ${i === 0 ? "col-span-2" : ""}`}>
                    <img src={p.image} alt={p.name} className={`w-full object-cover ${i === 0 ? "h-48" : "h-36"}`} />
                    <div className="p-3">
                      <p className="text-xs font-medium text-zinc-100 truncate">{p.name}</p>
                      <p className="text-xs text-indigo-400 font-bold mt-0.5">${p.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-y border-white/[0.06] bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck size={20} />, title: "Free Shipping", sub: "On orders over $50" },
            { icon: <Shield size={20} />, title: "2-Year Warranty", sub: "Full coverage" },
            { icon: <RotateCcw size={20} />, title: "30-Day Returns", sub: "Hassle-free" },
            { icon: <Zap size={20} />, title: "24/7 Support", sub: "Always here for you" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">{item.icon}</div>
              <div>
                <p className="text-sm font-semibold text-zinc-100">{item.title}</p>
                <p className="text-xs text-zinc-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Browse</p>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-50">Featured Categories</h2>
          </div>
          <button onClick={() => onNavigate("catalog")} className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-400 hover:text-indigo-400 transition-colors font-medium">
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <button key={cat.name} onClick={() => onNavigate("catalog")} className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-white/[0.06] hover:border-indigo-500/30 transition-all">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-base font-bold text-zinc-50">{cat.icon} {cat.name}</p>
                <p className="text-xs text-zinc-400">{cat.count} items</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="py-20 border-y border-white/[0.06]" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.03) 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">⚡ Limited Time</p>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-50">Flash Sale</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500 font-medium">Ends in:</span>
              <div className="flex items-center gap-1">
                {[countdown.h, countdown.m, countdown.s].map((v, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <span className="bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xl font-black text-zinc-50 tabular-nums min-w-[52px] text-center">{String(v).padStart(2,"0")}</span>
                    {i < 2 && <span className="text-zinc-500 font-bold">:</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {flashSaleProducts.map(p => <ProductCard key={p.id} product={p} onNavigate={onNavigate} onAddToCart={onAddToCart} />)}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">Hot Right Now</p>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-50">Trending Products</h2>
          </div>
          <button onClick={() => onNavigate("catalog")} className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-400 hover:text-cyan-400 transition-colors font-medium">
            See all <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingProducts.map(p => <ProductCard key={p.id} product={p} onNavigate={onNavigate} onAddToCart={onAddToCart} />)}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 border-y border-white/[0.06] bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Customer Favorites</p>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-50">Best Sellers</h2>
            </div>
            <button onClick={() => onNavigate("catalog")} className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-400 hover:text-amber-400 transition-colors font-medium">
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} onNavigate={onNavigate} onAddToCart={onAddToCart} />)}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Social Proof</p>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-50 mb-3">What Customers Say</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}</div>
            <span className="text-zinc-400 text-sm font-medium">4.9/5 from 12,000+ reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-6 hover:border-violet-500/20 transition-all">
              <StarRating rating={r.rating} />
              <p className="text-zinc-300 text-sm leading-relaxed mt-4 mb-5">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white">{r.avatar}</div>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{r.name}</p>
                  <p className="text-xs text-zinc-500">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-6">
          <button onClick={() => setReviewIdx(Math.max(0, reviewIdx - 1))} className="w-8 h-8 rounded-lg border border-white/10 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors"><ChevronLeft size={16} /></button>
          <button onClick={() => setReviewIdx(Math.min(reviews.length - 1, reviewIdx + 1))} className="w-8 h-8 rounded-lg border border-white/10 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors"><ChevronRight size={16} /></button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 border-y border-white/[0.06]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Zap size={24} className="text-indigo-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-50 mb-3">Stay in the Loop</h2>
          <p className="text-zinc-400 text-base mb-8">Get early access to flash sales, new arrivals, and exclusive deals. No spam, unsubscribe anytime.</p>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email address" className="flex-1 h-12 px-4 bg-zinc-900 border border-white/10 rounded-2xl text-zinc-100 text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
            <button type="submit" className="h-12 px-6 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-2xl transition-all whitespace-nowrap shadow-lg shadow-indigo-500/25">Subscribe →</button>
          </form>
          <p className="text-xs text-zinc-600 mt-3">Join 120,000+ subscribers. Read our <span className="text-indigo-400 cursor-pointer">Privacy Policy</span>.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 font-bold text-xl mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <span className="text-zinc-50">Kinbo</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed mb-4">The future of e-commerce. Premium products, world-class experience.</p>
              <div className="flex gap-3">
                {["𝕏","in","ig","yt"].map(s => (
                  <button key={s} className="w-8 h-8 rounded-lg bg-zinc-800 border border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 text-xs font-bold transition-all flex items-center justify-center">{s}</button>
                ))}
              </div>
            </div>
            {[
              { title: "Shop", links: ["Electronics", "Audio", "Phones", "Laptops", "Wearables", "Gaming"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Blog", "Partners"] },
              { title: "Support", links: ["Help Center", "Track Order", "Returns", "Warranty", "Contact Us"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-sm font-bold text-zinc-100 mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(l => (
                    <li key={l}><button className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">{l}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">© 2024 Kinbo, Inc. All rights reserved.</p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(l => (
                <button key={l} className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">{l}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
