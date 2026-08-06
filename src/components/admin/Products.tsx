import { useState } from "react"
import { Upload, Plus, X, Tag, DollarSign, Package, Image as ImageIcon, Search as SearchIcon, Globe, Check } from "lucide-react"

const tabs = ["General", "Images", "Pricing", "Inventory", "SEO"]
const categories = ["Audio", "Phones", "Laptops", "Tablets", "Wearables", "Gaming", "E-readers", "Electronics"]

export default function Products() {
  const [activeTab, setActiveTab] = useState("General")
  const [tags, setTags] = useState<string[]>(["wireless", "premium", "noise-cancelling"])
  const [tagInput, setTagInput] = useState("")
  const [saved, setSaved] = useState(false)
  const [search, setSearch] = useState("")

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags(prev => [...prev, tagInput.trim()])
      setTagInput("")
    }
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const previewProducts = [
    { name: "AirPods Pro Max", sku: "APP-001", category: "Audio", price: 549, stock: 45, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop" },
    { name: "iPhone 15 Pro", sku: "IP-002", category: "Phones", price: 999, stock: 78, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=80&h=80&fit=crop" },
    { name: "MacBook Air M3", sku: "MBA-003", category: "Laptops", price: 1299, stock: 32, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=80&h=80&fit=crop" },
  ].filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-5">
      {/* Product list sidebar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-300">Products</h3>
          <button className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            <Plus size={12} /> New
          </button>
        </div>
        <div className="relative">
          <SearchIcon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" className="w-full h-8 pl-8 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-xs text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
        </div>
        <div className="space-y-1.5">
          {previewProducts.map((p, i) => (
            <div key={p.sku} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${i === 0 ? "border-indigo-500/30 bg-indigo-500/5" : "border-white/[0.04] bg-zinc-900/40 hover:border-white/[0.08]"}`}>
              <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-zinc-800 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-zinc-200 truncate">{p.name}</p>
                <p className="text-[10px] text-zinc-500">{p.sku} · ${p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit form */}
      <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-white/[0.06] overflow-x-auto">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-3.5 text-xs font-semibold whitespace-nowrap transition-all -mb-px ${activeTab === tab ? "border-b-2 border-indigo-500 text-indigo-400" : "text-zinc-500 hover:text-zinc-300"}`}>{tab}</button>
          ))}
        </div>

        <div className="p-6 space-y-5">
          {activeTab === "General" && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Product Name</label>
                  <input type="text" defaultValue="AirPods Pro Max" className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Brand</label>
                  <input type="text" defaultValue="Apple" className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Category</label>
                  <select className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none appearance-none">
                    {categories.map(c => <option key={c} selected={c === "Audio"}>{c}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Description</label>
                  <textarea rows={3} defaultValue="Immersive high-fidelity audio with industry-leading Active Noise Cancellation. Computational audio with dynamic head tracking." className="w-full px-3 py-2 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors resize-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Tags</label>
                  <div className="flex flex-wrap gap-2 p-3 bg-zinc-800 border border-white/[0.08] rounded-xl min-h-[42px]">
                    {tags.map(t => (
                      <span key={t} className="flex items-center gap-1.5 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 text-xs font-medium px-2.5 py-1 rounded-full">
                        {t} <button onClick={() => setTags(prev => prev.filter(x => x !== t))}><X size={10} /></button>
                      </span>
                    ))}
                    <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} placeholder="Add tag…" className="bg-transparent outline-none text-xs text-zinc-400 placeholder:text-zinc-600 min-w-[80px]" />
                  </div>
                  <p className="text-[10px] text-zinc-600 mt-1">Press Enter to add a tag</p>
                </div>
              </div>
            </>
          )}

          {activeTab === "Images" && (
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                <div className="relative aspect-square bg-zinc-800 rounded-2xl border-2 border-indigo-500/40 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop" alt="" className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-indigo-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">MAIN</div>
                  <button className="absolute top-2 right-2 w-6 h-6 bg-black/50 rounded-lg flex items-center justify-center text-white"><X size={12} /></button>
                </div>
                <div className="relative aspect-square bg-zinc-800 rounded-2xl border border-white/[0.06] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop" alt="" className="w-full h-full object-cover" />
                  <button className="absolute top-2 right-2 w-6 h-6 bg-black/50 rounded-lg flex items-center justify-center text-white"><X size={12} /></button>
                </div>
                <button className="aspect-square bg-zinc-800/50 border-2 border-dashed border-zinc-700 rounded-2xl flex flex-col items-center justify-center gap-2 text-zinc-600 hover:border-indigo-500/40 hover:text-indigo-400 transition-all">
                  <Plus size={20} />
                  <span className="text-xs font-medium">Add Image</span>
                </button>
              </div>
              <div className="border-2 border-dashed border-zinc-700 hover:border-indigo-500/40 rounded-2xl p-8 text-center cursor-pointer transition-all group">
                <Upload size={24} className="text-zinc-600 group-hover:text-indigo-400 mx-auto mb-3 transition-colors" />
                <p className="text-sm font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors">Drop images here or click to upload</p>
                <p className="text-xs text-zinc-600 mt-1">PNG, JPG up to 10MB each</p>
              </div>
            </div>
          )}

          {activeTab === "Pricing" && (
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Regular Price", icon: <DollarSign size={14} />, value: "549", help: "The listed price before discounts" },
                { label: "Sale Price", icon: <Tag size={14} />, value: "499", help: "Discounted price shown to customers" },
                { label: "Cost Per Unit", icon: <DollarSign size={14} />, value: "320", help: "Your cost to source this product" },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{field.label}</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">{field.icon}</span>
                    <input type="number" defaultValue={field.value} className="w-full h-10 pl-9 pr-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                  </div>
                  <p className="text-[10px] text-zinc-600 mt-1">{field.help}</p>
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Tax Class</label>
                <select className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none appearance-none">
                  <option>Standard</option>
                  <option>Reduced</option>
                  <option>Zero Rate</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "Inventory" && (
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "SKU", value: "APP-001-PMAX", help: "Unique stock keeping unit" },
                { label: "Barcode (ISBN/UPC)", value: "194252393796", help: "Optional product barcode" },
                { label: "Stock Quantity", value: "45", help: "Current units in stock" },
                { label: "Low Stock Threshold", value: "20", help: "Alert when stock drops below this" },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{field.label}</label>
                  <input type="text" defaultValue={field.value} className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                  <p className="text-[10px] text-zinc-600 mt-1">{field.help}</p>
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-400 mb-2">Stock Status</label>
                <div className="flex gap-3 flex-wrap">
                  {["In Stock", "Out of Stock", "On Backorder"].map((s, i) => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="stock-status" defaultChecked={i === 0} className="accent-indigo-500" />
                      <span className="text-sm text-zinc-300">{s}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "SEO" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5 flex items-center gap-1.5"><SearchIcon size={12} />Meta Title</label>
                <input type="text" defaultValue="AirPods Pro Max – Premium Wireless Headphones | Kinbo" className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                <div className="flex justify-between mt-1">
                  <p className="text-[10px] text-zinc-600">Recommended: 50–60 characters</p>
                  <p className="text-[10px] text-zinc-500">57 / 60</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Meta Description</label>
                <textarea rows={3} defaultValue="Shop AirPods Pro Max at Kinbo. Industry-leading Active Noise Cancellation, spatial audio, and up to 30 hours of battery life. Free shipping available." className="w-full px-3 py-2 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors resize-none" />
                <div className="flex justify-between mt-1">
                  <p className="text-[10px] text-zinc-600">Recommended: 150–160 characters</p>
                  <p className="text-[10px] text-zinc-500">152 / 160</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5 flex items-center gap-1.5"><Globe size={12} />URL Slug</label>
                <div className="flex items-center bg-zinc-800 border border-white/[0.08] rounded-xl overflow-hidden">
                  <span className="px-3 py-2 text-xs text-zinc-600 bg-zinc-900 border-r border-white/[0.06] shrink-0">kinbo.com/products/</span>
                  <input type="text" defaultValue="airpods-pro-max" className="flex-1 h-10 px-3 text-sm text-zinc-100 bg-transparent outline-none" />
                </div>
              </div>
              {/* Preview */}
              <div className="bg-zinc-800/40 rounded-2xl p-4 border border-white/[0.04]">
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Search Preview</p>
                <p className="text-sm font-medium text-blue-400 mb-0.5">AirPods Pro Max – Premium Wireless Headphones | Kinbo</p>
                <p className="text-xs text-green-600 mb-1">kinbo.com/products/airpods-pro-max</p>
                <p className="text-xs text-zinc-400">Shop AirPods Pro Max at Kinbo. Industry-leading Active Noise Cancellation, spatial audio, and up to 30 hours of battery life.</p>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 pb-6">
          <button onClick={handleSave} className={`h-10 px-8 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${saved ? "bg-green-500 text-white" : "bg-indigo-500 hover:bg-indigo-600 text-white"}`}>
            {saved ? <><Check size={14} />Saved!</> : "Save Product"}
          </button>
        </div>
      </div>
    </div>
  )
}
