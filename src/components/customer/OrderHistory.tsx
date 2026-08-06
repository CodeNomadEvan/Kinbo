import { useState } from "react"
import { Package, Truck, Check, Clock, X, Download, ChevronDown, ChevronUp, Search } from "lucide-react"
import { orders } from "../../data/mockData"

interface Props { onNavigate: (page: string) => void }

const statusConfig = {
  pending: { label: "Pending", color: "bg-amber-500/15 text-amber-400", icon: <Clock size={12} /> },
  processing: { label: "Processing", color: "bg-blue-500/15 text-blue-400", icon: <Package size={12} /> },
  shipped: { label: "Shipped", color: "bg-indigo-500/15 text-indigo-400", icon: <Truck size={12} /> },
  delivered: { label: "Delivered", color: "bg-green-500/15 text-green-400", icon: <Check size={12} /> },
  cancelled: { label: "Cancelled", color: "bg-red-500/15 text-red-400", icon: <X size={12} /> },
}

export default function OrderHistory({ onNavigate }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  const userOrders = orders.filter(o => o.customerId === "c1" || ["ORD-7841", "ORD-7839", "ORD-7837"].includes(o.id))

  const filtered = userOrders
    .filter(o => filter === "all" || o.status === filter)
    .filter(o => !search || o.id.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-black text-zinc-50">Order History</h1>
          <span className="text-sm text-zinc-500">{userOrders.length} orders</span>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order ID…" className="w-full h-9 pl-9 pr-3 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
          </div>
          <div className="flex gap-1 flex-wrap">
            {["all", "pending", "processing", "shipped", "delivered", "cancelled"].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`h-9 px-3 rounded-xl text-xs font-semibold capitalize transition-all ${filter === f ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" : "bg-zinc-900 border border-white/[0.06] text-zinc-500 hover:text-zinc-300"}`}>{f}</button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Package size={32} className="text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-400 font-medium">No orders found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(order => {
              const cfg = statusConfig[order.status]
              const expanded = expandedId === order.id

              return (
                <div key={order.id} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden transition-all hover:border-white/[0.10]">
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                      {/* Order info */}
                      <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div>
                          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-0.5">Order</p>
                          <p className="text-sm font-bold text-indigo-400">{order.id}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-0.5">Date</p>
                          <p className="text-sm text-zinc-300">{order.date}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-0.5">Total</p>
                          <p className="text-sm font-bold text-zinc-100">${order.total.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-0.5">Status</p>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.color}`}>
                            {cfg.icon} {cfg.label}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button className="flex items-center gap-1.5 h-8 px-3 rounded-xl border border-white/[0.06] text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all">
                          <Download size={12} /> Invoice
                        </button>
                        <button onClick={() => setExpandedId(expanded ? null : order.id)} className="w-8 h-8 rounded-xl border border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all flex items-center justify-center">
                          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>
                    </div>

                    {/* Mini items preview */}
                    <div className="flex gap-2 mt-4">
                      {order.items.map(item => (
                        <div key={item.productId} className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-800 shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="flex items-center text-xs text-zinc-500 ml-1">
                        {order.items.length === 1 ? order.items[0].name : `${order.items.length} items`}
                      </div>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {expanded && (
                    <div className="border-t border-white/[0.06] p-4 sm:p-5 bg-zinc-950/50">
                      {/* Timeline */}
                      <div className="mb-5">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Order Timeline</p>
                        <div className="flex gap-0 overflow-x-auto pb-2">
                          {["Order Placed", "Confirmed", "Shipped", "Delivered"].map((milestone, i) => {
                            const done = order.status === "delivered" ? true : order.status === "shipped" ? i < 3 : order.status === "processing" ? i < 2 : i < 1
                            return (
                              <div key={milestone} className="flex items-center flex-1 min-w-0">
                                <div className="flex flex-col items-center shrink-0">
                                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${done ? "bg-indigo-500 border-indigo-500" : "border-zinc-700 bg-zinc-900"}`}>
                                    {done ? <Check size={12} className="text-white" /> : <div className="w-2 h-2 rounded-full bg-zinc-700" />}
                                  </div>
                                  <p className={`text-[10px] font-medium mt-1.5 text-center whitespace-nowrap ${done ? "text-zinc-300" : "text-zinc-600"}`}>{milestone}</p>
                                </div>
                                {i < 3 && <div className={`flex-1 h-0.5 mx-1 ${i < (order.status === "delivered" ? 3 : order.status === "shipped" ? 2 : 1) ? "bg-indigo-500" : "bg-zinc-800"}`} />}
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2 mb-4">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Items</p>
                        {order.items.map(item => (
                          <div key={item.productId} className="flex items-center gap-3 bg-zinc-900 rounded-xl p-3">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-zinc-800" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-zinc-200 truncate">{item.name}</p>
                              <p className="text-xs text-zinc-500">Qty: {item.qty}</p>
                            </div>
                            <p className="text-sm font-bold text-zinc-100">${(item.price * item.qty).toLocaleString()}</p>
                          </div>
                        ))}
                      </div>

                      {/* Address + payment */}
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div className="bg-zinc-900 rounded-xl p-3">
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Shipping Address</p>
                          <p className="text-sm text-zinc-300">{order.shippingAddress}</p>
                        </div>
                        <div className="bg-zinc-900 rounded-xl p-3">
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Payment</p>
                          <p className="text-sm text-zinc-300">{order.paymentMethod}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
