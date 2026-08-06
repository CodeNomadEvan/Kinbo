import { useState } from "react"
import { User, MapPin, Heart, Package, Settings, Camera, Plus, Trash2, Check, Bell, Shield, LogOut } from "lucide-react"
import { products, orders } from "../../data/mockData"

interface Props { onNavigate: (page: string) => void }

const tabs = [
  { id: "info", label: "Personal Info", icon: <User size={15} /> },
  { id: "addresses", label: "Addresses", icon: <MapPin size={15} /> },
  { id: "wishlist", label: "Wishlist", icon: <Heart size={15} /> },
  { id: "orders", label: "Orders", icon: <Package size={15} /> },
  { id: "settings", label: "Settings", icon: <Settings size={15} /> },
]

export default function UserProfile({ onNavigate }: Props) {
  const [activeTab, setActiveTab] = useState("info")
  const [saved, setSaved] = useState(false)

  const userOrders = orders.slice(0, 3)
  const wishlist = products.slice(0, 4)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-2xl font-black text-white">SC</div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-zinc-800 border border-white/[0.08] rounded-xl flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors">
              <Camera size={13} />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-black text-zinc-50">Sarah Chen</h1>
            <p className="text-sm text-zinc-500">sarah.chen@email.com · Member since Jan 2023</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">⭐ VIP Member</span>
              <span className="text-xs font-medium text-zinc-400 bg-zinc-800 border border-white/[0.06] px-3 py-1 rounded-full">12 orders</span>
              <span className="text-xs font-medium text-zinc-400 bg-zinc-800 border border-white/[0.06] px-3 py-1 rounded-full">$4,250 spent</span>
            </div>
          </div>
          <button className="shrink-0 h-9 px-4 rounded-xl border border-white/[0.08] text-sm text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all flex items-center gap-2">
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-5">
          {/* Sidebar tabs */}
          <div className="sm:w-48 shrink-0">
            <nav className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-2 space-y-1">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? "bg-indigo-500/15 text-indigo-400" : "text-zinc-500 hover:text-zinc-100 hover:bg-white/5"}`}>
                  {tab.icon} {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            {activeTab === "info" && (
              <div>
                <h2 className="text-base font-bold text-zinc-100 mb-5">Personal Information</h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  {[
                    ["First Name", "Sarah"],
                    ["Last Name", "Chen"],
                    ["Email Address", "sarah.chen@email.com"],
                    ["Phone Number", "+1 (555) 0101"],
                    ["Date of Birth", "March 12, 1992"],
                    ["Gender", "Female"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <label className="block text-xs font-semibold text-zinc-500 mb-1.5">{label}</label>
                      <input type="text" defaultValue={value} className="w-full h-10 px-3 bg-zinc-800 border border-white/[0.06] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors" />
                    </div>
                  ))}
                </div>
                <button onClick={handleSave} className={`h-10 px-6 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${saved ? "bg-green-500 text-white" : "bg-indigo-500 hover:bg-indigo-600 text-white"}`}>
                  {saved ? <><Check size={14} />Saved!</> : "Save Changes"}
                </button>
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-zinc-100">Saved Addresses</h2>
                  <button className="flex items-center gap-1.5 h-9 px-4 bg-indigo-500/15 hover:bg-indigo-500 text-indigo-400 hover:text-white rounded-xl text-sm font-semibold transition-all border border-indigo-500/20">
                    <Plus size={14} /> Add New
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: "Home", address: "456 Market St, Apt 12C\nSan Francisco, CA 94105\nUnited States", default: true },
                    { label: "Office", address: "100 Pine Street, Floor 15\nSan Francisco, CA 94111\nUnited States", default: false },
                  ].map(addr => (
                    <div key={addr.label} className={`relative bg-zinc-800/50 border rounded-2xl p-4 ${addr.default ? "border-indigo-500/30" : "border-white/[0.06]"}`}>
                      {addr.default && <span className="absolute top-3 right-3 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Default</span>}
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={14} className="text-indigo-400" />
                        <span className="text-sm font-bold text-zinc-100">{addr.label}</span>
                      </div>
                      <p className="text-sm text-zinc-400 whitespace-pre-line leading-relaxed mb-3">{addr.address}</p>
                      <div className="flex gap-2">
                        <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Edit</button>
                        {!addr.default && <button className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors">Delete</button>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-zinc-100">Wishlist</h2>
                  <span className="text-sm text-zinc-500">{wishlist.length} items</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {wishlist.map(p => (
                    <div key={p.id} className="flex items-center gap-3 bg-zinc-800/50 rounded-2xl p-3 border border-white/[0.04]">
                      <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover bg-zinc-700 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-zinc-500 font-medium">{p.brand}</p>
                        <p className="text-sm font-semibold text-zinc-100 truncate">{p.name}</p>
                        <p className="text-sm font-bold text-indigo-400 mt-0.5">${p.price.toLocaleString()}</p>
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <button className="w-7 h-7 bg-indigo-500/15 hover:bg-indigo-500 text-indigo-400 hover:text-white rounded-lg flex items-center justify-center transition-all">
                          <Plus size={12} />
                        </button>
                        <button className="w-7 h-7 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg flex items-center justify-center transition-all">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-zinc-100">Recent Orders</h2>
                  <button onClick={() => onNavigate("order-history")} className="text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors">View all →</button>
                </div>
                <div className="space-y-3">
                  {userOrders.map(order => (
                    <div key={order.id} className="flex items-center gap-4 bg-zinc-800/50 rounded-2xl p-4 border border-white/[0.04]">
                      <div className="flex gap-1.5 shrink-0">
                        {order.items.slice(0, 2).map(item => (
                          <img key={item.productId} src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover bg-zinc-700" />
                        ))}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-indigo-400">{order.id}</p>
                        <p className="text-xs text-zinc-500">{order.date} · {order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-zinc-100">${order.total.toLocaleString()}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${order.status === "delivered" ? "bg-green-500/15 text-green-400" : order.status === "shipped" ? "bg-indigo-500/15 text-indigo-400" : "bg-amber-500/15 text-amber-400"}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-bold text-zinc-100 mb-4">Notifications</h2>
                  <div className="space-y-3">
                    {[
                      { label: "Order updates", sub: "Get notified when your order status changes", defaultOn: true },
                      { label: "Promotions & deals", sub: "Receive emails about flash sales and discounts", defaultOn: true },
                      { label: "New arrivals", sub: "Be the first to know about new products", defaultOn: false },
                      { label: "Security alerts", sub: "Get notified about account activity", defaultOn: true },
                    ].map(setting => (
                      <div key={setting.label} className="flex items-start justify-between gap-4 p-4 bg-zinc-800/50 rounded-2xl border border-white/[0.04]">
                        <div className="flex items-start gap-3">
                          <Bell size={16} className="text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-zinc-200">{setting.label}</p>
                            <p className="text-xs text-zinc-500 mt-0.5">{setting.sub}</p>
                          </div>
                        </div>
                        <button className={`relative w-10 h-5.5 rounded-full transition-colors shrink-0 mt-0.5 ${setting.defaultOn ? "bg-indigo-500" : "bg-zinc-700"}`} style={{ minWidth: 36, height: 20 }}>
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${setting.defaultOn ? "translate-x-4" : "translate-x-0.5"}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-bold text-zinc-100 mb-4">Security</h2>
                  <div className="space-y-3">
                    {[
                      { icon: <Shield size={16} />, label: "Change Password", sub: "Last changed 3 months ago", action: "Update" },
                      { icon: <Shield size={16} />, label: "Two-Factor Authentication", sub: "Add an extra layer of security", action: "Enable" },
                    ].map(item => (
                      <div key={item.label} className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-2xl border border-white/[0.04]">
                        <div className="flex items-center gap-3">
                          <div className="text-zinc-500">{item.icon}</div>
                          <div>
                            <p className="text-sm font-semibold text-zinc-200">{item.label}</p>
                            <p className="text-xs text-zinc-500">{item.sub}</p>
                          </div>
                        </div>
                        <button className="h-8 px-4 rounded-xl bg-zinc-700 hover:bg-zinc-600 text-xs font-semibold text-zinc-200 transition-all">{item.action}</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-5">
                  <button className="text-sm text-red-400 hover:text-red-300 font-medium transition-colors">Delete Account</button>
                  <p className="text-xs text-zinc-600 mt-1">This action cannot be undone.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
