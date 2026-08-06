import { useState } from "react"
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Plus, Minus, Share2, ChevronLeft } from "lucide-react"
import { products } from "../../data/mockData"

interface Props {
  onNavigate: (page: string) => void
  onAddToCart: (id: string) => void
}

const reviews = [
  { name: "Emma W.", avatar: "EW", rating: 5, date: "Nov 28, 2024", title: "Best purchase of the year", text: "Absolutely incredible quality. The audio is crisp and the noise cancellation is on another level. Worth every penny." },
  { name: "Noah W.", avatar: "NW", rating: 5, date: "Nov 20, 2024", title: "Premium in every way", text: "Build quality is exceptional. The over-ear fit is comfortable even after hours of use. Sound profile is perfectly balanced." },
  { name: "Sophia M.", avatar: "SM", rating: 4, date: "Nov 15, 2024", title: "Great but pricey", text: "The sound quality is phenomenal and features are amazing. Only wish it came with more color options. Highly recommend!" },
]

export default function ProductDetails({ onNavigate, onAddToCart }: Props) {
  const product = products[0]
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const [liked, setLiked] = useState(false)
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description")
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    onAddToCart(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const colorHex: Record<string, string> = {
    "Space Gray": "#3a3a3c", "Silver": "#c8c8cc", "Sky Blue": "#a8d8ea", "Pink": "#ffb7c5", "Midnight": "#1d1d21",
    "Natural Titanium": "#c4b39a", "Blue Titanium": "#5a7d9a", "White Titanium": "#e8e8ec", "Black Titanium": "#2d2d30",
    "Midnight Blue": "#1c1c28",
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
          <button onClick={() => onNavigate("landing")} className="hover:text-zinc-300 transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate("catalog")} className="hover:text-zinc-300 transition-colors">Shop</button>
          <span>/</span>
          <button onClick={() => onNavigate("catalog")} className="hover:text-zinc-300 transition-colors">{product.category}</button>
          <span>/</span>
          <span className="text-zinc-300 truncate max-w-[160px]">{product.name}</span>
        </div>

        <button onClick={() => onNavigate("catalog")} className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 mb-8 transition-colors">
          <ChevronLeft size={15} /> Back to catalog
        </button>

        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-zinc-900 rounded-3xl overflow-hidden border border-white/[0.06]">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              <button onClick={() => setLiked(!liked)} className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-black/60">
                <Heart size={18} className={liked ? "fill-red-500 text-red-500" : "text-white"} />
              </button>
              <button className="absolute top-4 left-4 w-10 h-10 rounded-2xl bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-black/60">
                <Share2 size={16} className="text-white" />
              </button>
              {product.isFlashSale && product.originalPrice && (
                <div className="absolute bottom-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                  Save ${product.originalPrice - product.price}
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === i ? "border-indigo-500" : "border-white/[0.06] hover:border-white/20"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full">{product.brand}</span>
              <span className="text-xs text-zinc-500">{product.category}</span>
            </div>
            <h1 className="text-3xl font-black text-zinc-50 mb-3 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} className={i <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />)}
              </div>
              <span className="text-sm font-bold text-zinc-200">{product.rating}</span>
              <span className="text-sm text-zinc-500">({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl font-black text-zinc-50">${product.price.toLocaleString()}</span>
              {product.originalPrice && <>
                <span className="text-xl text-zinc-600 line-through">${product.originalPrice}</span>
                <span className="text-sm font-bold text-green-400 bg-green-500/10 px-2.5 py-1 rounded-xl">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </span>
              </>}
            </div>

            {/* Color */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-zinc-300">Color</h3>
                <span className="text-sm text-zinc-400">{selectedColor}</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map(color => (
                  <button key={color} onClick={() => setSelectedColor(color)} title={color} className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color ? "border-indigo-400 scale-110" : "border-zinc-700 hover:border-zinc-500"}`} style={{ background: colorHex[color] || "#3f3f46" }} />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-zinc-300 mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-zinc-900 border border-white/[0.08] rounded-xl">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"><Minus size={14} /></button>
                  <span className="w-8 text-center text-sm font-bold text-zinc-100">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"><Plus size={14} /></button>
                </div>
                <span className="text-xs text-zinc-500">{product.stock} in stock</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map(tag => (
                <span key={tag} className="text-xs text-zinc-400 bg-zinc-800 border border-white/[0.06] rounded-full px-3 py-1">{tag}</span>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-3 mb-6">
              <button onClick={handleAddToCart} className={`flex-1 h-12 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${added ? "bg-green-500 text-white shadow-green-500/25" : "bg-indigo-500 hover:bg-indigo-600 text-white shadow-indigo-500/25"}`}>
                <ShoppingCart size={16} /> {added ? "Added to Cart!" : "Add to Cart"}
              </button>
              <button className="h-12 px-6 rounded-2xl font-semibold text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-100 transition-all border border-white/[0.06]">Buy Now</button>
            </div>

            {/* Trust icons */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <Truck size={16} />, title: "Free Shipping", sub: "Orders over $50" },
                { icon: <Shield size={16} />, title: "2-Year Warranty", sub: "Full coverage" },
                { icon: <RotateCcw size={16} />, title: "30-Day Returns", sub: "Hassle-free" },
              ].map(item => (
                <div key={item.title} className="bg-zinc-900/60 border border-white/[0.06] rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1.5 text-indigo-400">{item.icon}</div>
                  <p className="text-xs font-semibold text-zinc-200">{item.title}</p>
                  <p className="text-[10px] text-zinc-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex gap-1 border-b border-white/[0.06] mb-6">
            {(["description", "specs", "reviews"] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-3 text-sm font-semibold capitalize transition-all -mb-px ${activeTab === tab ? "border-b-2 border-indigo-500 text-indigo-400" : "text-zinc-500 hover:text-zinc-300"}`}>
                {tab} {tab === "reviews" && `(${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="max-w-2xl">
              <p className="text-zinc-300 leading-relaxed">{product.description}</p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {["Premium acoustic engineering", "Industry-leading ANC", "30-hour battery life", "Spatial audio support", "USB-C & Lightning", "Foldable design"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/15 flex items-center justify-center shrink-0">
                      <svg width="8" height="6" fill="none" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-2xl bg-zinc-900/40 border border-white/[0.06] rounded-2xl overflow-hidden">
              {[["Driver", "40mm dynamic driver with planar diaphragm"], ["Frequency Response", "20Hz – 20,000Hz"], ["Max SPL", "102 dB"], ["Impedance", "35 ohms"], ["Battery", "Up to 30 hours (ANC off)"], ["Charging", "USB-C, 10min = 3hrs"], ["Weight", "250g"], ["Connectivity", "Bluetooth 5.3, AAC, SBC, aptX HD"], ["Colors", product.colors.join(", ")]].map(([k, v], i) => (
                <div key={k} className={`flex px-5 py-3 text-sm gap-4 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                  <span className="w-40 shrink-0 text-zinc-500 font-medium">{k}</span>
                  <span className="text-zinc-300">{v}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="max-w-2xl space-y-4">
              <div className="bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-5 flex flex-col sm:flex-row gap-6">
                <div className="text-center shrink-0">
                  <p className="text-5xl font-black text-zinc-50">{product.rating}</p>
                  <div className="flex gap-0.5 justify-center mt-1 mb-1">{[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}</div>
                  <p className="text-xs text-zinc-500">{product.reviewCount.toLocaleString()} reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5,4,3,2,1].map(r => (
                    <div key={r} className="flex items-center gap-3">
                      <span className="text-xs text-zinc-500 w-4">{r}</span>
                      <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r === 5 ? 75 : r === 4 ? 18 : r === 3 ? 5 : 2}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {reviews.map(r => (
                <div key={r.name} className="bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white">{r.avatar}</div>
                      <div>
                        <p className="text-sm font-semibold text-zinc-100">{r.name}</p>
                        <div className="flex gap-0.5 mt-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={10} className={i <= r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />)}</div>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-600">{r.date}</span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-200 mb-1">{r.title}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related products */}
        <div className="mt-12">
          <h2 className="text-xl font-black text-zinc-50 mb-5">You May Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.slice(1, 6).map(p => (
              <div key={p.id} onClick={() => onNavigate("product-detail")} className="cursor-pointer group bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all">
                <div className="aspect-square overflow-hidden bg-zinc-950">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3">
                  <p className="text-xs text-zinc-500 mb-0.5">{p.brand}</p>
                  <p className="text-sm font-semibold text-zinc-100 truncate">{p.name}</p>
                  <p className="text-sm font-bold text-indigo-400 mt-1">${p.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
