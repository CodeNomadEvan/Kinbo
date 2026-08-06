import { useState } from "react"
import { Search, Plus, Edit, Trash2, X, AlertTriangle, Package, Check } from "lucide-react"
import { products } from "../../data/mockData"

type Product = typeof products[0]

function StockBar({ stock, max = 200 }: { stock: number; max?: number }) {
  const pct = Math.min(100, (stock / max) * 100)
  const color = stock < 20 ? "bg-red-500" : stock < 50 ? "bg-amber-500" : "bg-green-500"
  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`text-xs font-bold shrink-0 ${stock < 20 ? "text-red-400" : stock < 50 ? "text-amber-400" : "text-green-400"}`}>{stock}</span>
    </div>
  )
}

function ProductModal({ product, onClose, onSave }: { product: Partial<Product>; onClose: () => void; onSave: (p: Partial<Product>) => void }) {
  const [form, setForm] = useState({ name: product.name || "", brand: product.brand || "", category: product.category || "", price: product.price || 0, stock: product.stock || 0 })
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-zinc-900 border border-white/[0.08] rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-zinc-100">{product.id ? "Edit Product" : "Add Product"}</h3>
          <button onClick={onClose}><X size={18} className="text-zinc-400" /></button>
        </div>
        <div className="space-y-4">
          {[
            { key: "name", label: "Product Name", type: "text" },
            { key: "brand", label: "Brand", type: "text" },
            { key: "category", label: "Category", type: "text" },
            { key: "price", label: "Price ($)", type: "number" },
            { key: "stock", label: "Stock Quantity", type: "number" },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{field.label}</label>
              <input type={field.type} value={(form as any)[field.key]} onChange={e => setForm(f => ({ ...f, [field.key]: field.type === "number" ? +e.target.value : e.target.value }))} className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 h-10 rounded-xl border border-white/[0.08] text-zinc-400 hover:bg-white/5 text-sm font-medium transition-all">Cancel</button>
          <button onClick={() => { onSave({ ...product, ...form }); onClose() }} className="flex-1 h-10 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2"><Check size={14} />Save</button>
        </div>
      </div>
    </div>
  )
}

export default function Inventory() {
  const [search, setSearch] = useState("")
  const [stockFilter, setStockFilter] = useState("all")
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null)
  const [editProduct, setEditProduct] = useState<Partial<Product>>({})
  const [productList, setProductList] = useState(products)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = productList
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    .filter(p => stockFilter === "all" || (stockFilter === "low" && p.stock < 50) || (stockFilter === "critical" && p.stock < 20) || (stockFilter === "ok" && p.stock >= 50))

  const handleSave = (updated: Partial<Product>) => {
    if (updated.id) {
      setProductList(prev => prev.map(p => p.id === updated.id ? { ...p, ...updated } : p))
    } else {
      setProductList(prev => [...prev, { ...updated, id: `p${Date.now()}`, images: [], description: "", colors: [], tags: [], rating: 4.5, reviewCount: 0 } as Product])
    }
  }

  const handleDelete = (id: string) => {
    setProductList(prev => prev.filter(p => p.id !== id))
    setDeleteId(null)
  }

  const lowCount = productList.filter(p => p.stock < 20).length
  const okCount = productList.filter(p => p.stock >= 50).length

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Products", value: productList.length, color: "text-indigo-400", bg: "" },
          { label: "Low Stock", value: lowCount, color: "text-amber-400", bg: "border-amber-500/20" },
          { label: "In Stock", value: okCount, color: "text-green-400", bg: "border-green-500/20" },
        ].map(s => (
          <div key={s.label} className={`bg-zinc-900/60 border ${s.bg || "border-white/[0.06]"} rounded-2xl p-4 text-center`}>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-zinc-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" className="w-full h-9 pl-9 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-sm text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[["all", "All"], ["critical", "Critical (<20)"], ["low", "Low (<50)"], ["ok", "In Stock"]].map(([key, label]) => (
            <button key={key} onClick={() => setStockFilter(key)} className={`h-9 px-3 rounded-xl text-xs font-semibold transition-all ${stockFilter === key ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" : "bg-zinc-900 border border-white/[0.06] text-zinc-500 hover:text-zinc-300"}`}>{label}</button>
          ))}
        </div>
        <button onClick={() => { setEditProduct({}); setModalMode("add") }} className="flex items-center gap-2 h-9 px-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-sm font-semibold transition-all ml-auto shadow-lg shadow-indigo-500/20">
          <Plus size={15} /> Add Product
        </button>
      </div>

      {/* Low stock warning banner */}
      {lowCount > 0 && (
        <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl px-4 py-3">
          <AlertTriangle size={16} className="text-amber-400 shrink-0" />
          <p className="text-sm text-amber-300"><span className="font-bold">{lowCount} products</span> are running low on stock and need restocking soon.</p>
        </div>
      )}

      {/* Table */}
      <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Product", "Category", "Brand", "Price", "Stock Level", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover bg-zinc-800 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-200 truncate">{p.name}</p>
                        {p.stock < 20 && <span className="text-[9px] font-bold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">CRITICAL</span>}
                        {p.stock >= 20 && p.stock < 50 && <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">LOW</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-400">{p.category}</td>
                  <td className="px-4 py-3 text-xs text-zinc-400">{p.brand}</td>
                  <td className="px-4 py-3 text-sm font-bold text-zinc-100">${p.price.toLocaleString()}</td>
                  <td className="px-4 py-3 w-40"><StockBar stock={p.stock} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => { setEditProduct(p); setModalMode("edit") }} className="w-7 h-7 rounded-lg bg-zinc-800 text-zinc-400 hover:text-indigo-400 hover:bg-indigo-500/10 flex items-center justify-center transition-all"><Edit size={12} /></button>
                      <button onClick={() => setDeleteId(p.id)} className="w-7 h-7 rounded-lg bg-zinc-800 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 flex items-center justify-center transition-all"><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalMode && <ProductModal product={editProduct} onClose={() => setModalMode(null)} onSave={handleSave} />}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative bg-zinc-900 border border-white/[0.08] rounded-2xl p-6 w-full max-w-sm shadow-2xl text-center">
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trash2 size={20} className="text-red-400" />
            </div>
            <h3 className="text-base font-bold text-zinc-100 mb-2">Delete Product?</h3>
            <p className="text-sm text-zinc-400 mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 h-10 rounded-xl border border-white/[0.08] text-zinc-400 hover:bg-white/5 text-sm font-medium transition-all">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 h-10 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
