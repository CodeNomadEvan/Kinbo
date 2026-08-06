import { useState } from "react"
import { Search, SlidersHorizontal, Star, ShoppingCart, Heart, Grid3x3, List, X, ChevronDown } from "lucide-react"
import { products } from "../../data/mockData"

interface Props {
  onNavigate: (page: string) => void
  onAddToCart: (id: string) => void
}

const categories = ["All", "Audio", "Phones", "Laptops", "Tablets", "Wearables", "Gaming", "E-readers"]
const brands = ["Apple", "Sony", "Samsung", "Dell", "Nintendo", "Amazon"]
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Best Rating", "Most Reviews"]

export default function ProductCatalog({ onNavigate, onAddToCart }: Props) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 1600])
  const [sort, setSort] = useState("Featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand])
  }
  const toggleLike = (id: string) => {
    setLikedIds(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }

  let filtered = products
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === "All" || p.category === category)
    .filter(p => selectedBrands.length === 0 || selectedBrands.includes(p.brand))
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

  if (sort === "Price: Low to High") filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === "Price: High to Low") filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === "Best Rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating)
  if (sort === "Most Reviews") filtered = [...filtered].sort((a, b) => b.reviewCount - a.reviewCount)

  const perPage = 8
  const totalPages = Math.ceil(filtered.length / perPage)
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Category</h3>
        <div className="space-y-1">
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${category === c ? "bg-indigo-500/15 text-indigo-400 font-semibold" : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Price Range</h3>
        <div className="px-1">
          <input type="range" min={0} max={1600} value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-full" />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-zinc-400 bg-zinc-800 rounded-lg px-2 py-1">$0</span>
            <span className="text-xs text-zinc-100 font-semibold bg-indigo-500/15 text-indigo-400 rounded-lg px-2 py-1">${priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Brand</h3>
        <div className="space-y-2">
          {brands.map(b => (
            <label key={b} className="flex items-center gap-2.5 cursor-pointer group">
              <div onClick={() => toggleBrand(b)} className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${selectedBrands.includes(b) ? "bg-indigo-500 border-indigo-500" : "border-white/20 hover:border-indigo-500/50"}`}>
                {selectedBrands.includes(b) && <svg width="8" height="6" fill="none" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
              <span className={`text-sm transition-colors ${selectedBrands.includes(b) ? "text-zinc-100" : "text-zinc-400 group-hover:text-zinc-200"}`}>{b}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Min. Rating</h3>
        <div className="space-y-1.5">
          {[4, 3, 2].map(r => (
            <button key={r} className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={12} className={i <= r ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />)}
              </div>
              <span className="text-xs">& up</span>
            </button>
          ))}
        </div>
      </div>

      {(selectedBrands.length > 0 || category !== "All" || priceRange[1] < 1600) && (
        <button onClick={() => { setSelectedBrands([]); setCategory("All"); setPriceRange([0, 1600]) }} className="w-full text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-xl py-2 transition-all font-semibold">
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      {/* Header */}
      <div className="border-b border-white/[0.06] bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <h1 className="text-2xl font-black text-zinc-50 mb-4">Product Catalog</h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} placeholder="Search products, brands…" className="w-full h-10 pl-10 pr-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
              {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"><X size={14} /></button>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 h-10 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-400 hover:text-zinc-100 hover:border-white/[0.12] transition-all lg:hidden">
                <SlidersHorizontal size={15} /> Filters
              </button>
              <div className="relative">
                <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 h-10 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-400 hover:text-zinc-100 hover:border-white/[0.12] transition-all">
                  <span className="hidden sm:inline text-zinc-500">Sort:</span> {sort} <ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-zinc-900 border border-white/[0.08] rounded-xl overflow-hidden shadow-2xl z-20">
                    {sortOptions.map(s => (
                      <button key={s} onClick={() => { setSort(s); setSortOpen(false) }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${sort === s ? "text-indigo-400 font-semibold" : "text-zinc-400"}`}>{s}</button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex border border-white/[0.08] rounded-xl overflow-hidden">
                <button onClick={() => setViewMode("grid")} className={`w-10 h-10 flex items-center justify-center transition-colors ${viewMode === "grid" ? "bg-indigo-500/15 text-indigo-400" : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"}`}><Grid3x3 size={15} /></button>
                <button onClick={() => setViewMode("list")} className={`w-10 h-10 flex items-center justify-center transition-colors ${viewMode === "list" ? "bg-indigo-500/15 text-indigo-400" : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"}`}><List size={15} /></button>
              </div>
            </div>
          </div>
          {/* Active filter pills */}
          {(selectedBrands.length > 0 || category !== "All") && (
            <div className="flex flex-wrap gap-2 mt-3">
              {category !== "All" && <span className="flex items-center gap-1.5 text-xs font-medium bg-indigo-500/15 text-indigo-400 rounded-full px-3 py-1">{category}<button onClick={() => setCategory("All")}><X size={10} /></button></span>}
              {selectedBrands.map(b => <span key={b} className="flex items-center gap-1.5 text-xs font-medium bg-zinc-800 text-zinc-300 rounded-full px-3 py-1">{b}<button onClick={() => toggleBrand(b)}><X size={10} /></button></span>)}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex gap-6">
        {/* Sidebar filters (desktop) */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24 bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            <FilterPanel />
          </div>
        </aside>

        {/* Mobile filters overlay */}
        {showFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-72 bg-zinc-950 border-l border-white/[0.06] p-5 overflow-y-auto">
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-bold text-zinc-100">Filters</h2>
                <button onClick={() => setShowFilters(false)}><X size={20} className="text-zinc-400" /></button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Products */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-zinc-500 mb-4 font-medium">{filtered.length} products found</p>

          {paged.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4">
                <Search size={24} className="text-zinc-600" />
              </div>
              <h3 className="text-lg font-bold text-zinc-300 mb-2">No products found</h3>
              <p className="text-zinc-500 text-sm">Try adjusting your search or filters.</p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {paged.map(product => (
                <div key={product.id} onClick={() => onNavigate("product-detail")} className="group cursor-pointer bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden hover:border-indigo-500/30 hover:bg-zinc-900 transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden bg-zinc-950">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {product.isFlashSale && product.originalPrice && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </div>
                    )}
                    <button onClick={e => { e.stopPropagation(); toggleLike(product.id) }} className="absolute top-2 right-2 w-8 h-8 rounded-xl bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <Heart size={13} className={likedIds.has(product.id) ? "fill-red-500 text-red-500" : "text-white"} />
                    </button>
                  </div>
                  <div className="p-3">
                    <p className="text-[11px] text-zinc-500 mb-0.5 font-medium">{product.brand}</p>
                    <h3 className="text-sm font-semibold text-zinc-100 mb-2 truncate">{product.name}</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => <Star key={i} size={10} className={i <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />)}
                      </div>
                      <span className="text-[10px] text-zinc-600">({product.reviewCount.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-zinc-50">${product.price.toLocaleString()}</span>
                      <button onClick={e => { e.stopPropagation(); onAddToCart(product.id) }} className="h-7 px-2.5 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all">
                        <ShoppingCart size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {paged.map(product => (
                <div key={product.id} onClick={() => onNavigate("product-detail")} className="group cursor-pointer flex gap-4 bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-4 hover:border-indigo-500/30 transition-all">
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-zinc-950 shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-500 font-medium">{product.brand}</p>
                    <h3 className="text-base font-semibold text-zinc-100 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={11} className={i <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-700"} />)}</div>
                      <span className="text-xs text-zinc-500">{product.rating} ({product.reviewCount.toLocaleString()})</span>
                    </div>
                    <p className="text-xs text-zinc-500 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="shrink-0 text-right flex flex-col items-end justify-between">
                    <div>
                      <p className="text-lg font-black text-zinc-50">${product.price.toLocaleString()}</p>
                      {product.originalPrice && <p className="text-xs text-zinc-600 line-through">${product.originalPrice}</p>}
                    </div>
                    <button onClick={e => { e.stopPropagation(); onAddToCart(product.id) }} className="flex items-center gap-2 h-9 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold transition-all">
                      <ShoppingCart size={14} /> Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-9 h-9 rounded-xl border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/5 disabled:opacity-30 transition-all flex items-center justify-center text-sm">←</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)} className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${page === n ? "bg-indigo-500 text-white" : "border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/5"}`}>{n}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-9 h-9 rounded-xl border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/5 disabled:opacity-30 transition-all flex items-center justify-center text-sm">→</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
