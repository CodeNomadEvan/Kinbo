import { useState } from "react"
import { Search, X, Eye, ChevronDown, Truck, Package, Check, Clock } from "lucide-react"
import { orders } from "../../data/mockData"

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "Pending", color: "bg-amber-500/15 text-amber-400", icon: <Clock size={11} /> },
  processing: { label: "Processing", color: "bg-blue-500/15 text-blue-400", icon: <Package size={11} /> },
  shipped: { label: "Shipped", color: "bg-indigo-500/15 text-indigo-400", icon: <Truck size={11} /> },
  delivered: { label: "Delivered", color: "bg-green-500/15 text-green-400", icon: <Check size={11} /> },
  cancelled: { label: "Cancelled", color: "bg-red-500/15 text-red-400", icon: <X size={11} /> },
}

export default function Orders() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all")
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null)
  const [orderStatuses, setOrderStatuses] = useState<Record<string, OrderStatus>>(
    Object.fromEntries(orders.map(o => [o.id, o.status as OrderStatus]))
  )

  const filtered = orders
    .filter(o => !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.customerName.toLowerCase().includes(search.toLowerCase()))
    .filter(o => statusFilter === "all" || orderStatuses[o.id] === statusFilter)

  const updateStatus = (orderId: string, status: OrderStatus) => {
    setOrderStatuses(prev => ({ ...prev, [orderId]: status }))
    if (selectedOrder?.id === orderId) setSelectedOrder(prev => prev ? { ...prev, status } : null)
  }

  const counts = Object.values(orderStatuses).reduce((acc, s) => ({ ...acc, [s]: (acc[s] || 0) + 1 }), {} as Record<string, number>)

  return (
    <div className="space-y-4">
      {/* Status tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "all", label: `All (${orders.length})` },
          ...Object.entries(statusConfig).map(([k, v]) => ({ key: k, label: `${v.label} (${counts[k] || 0})` })),
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setStatusFilter(key as "all" | OrderStatus)} className={`h-8 px-4 rounded-xl text-xs font-semibold transition-all ${statusFilter === key ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" : "bg-zinc-900 border border-white/[0.06] text-zinc-500 hover:text-zinc-300"}`}>{label}</button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order ID or customer…" className="w-full h-9 pl-9 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-sm text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
      </div>

      <div className="flex gap-4 min-h-0">
        {/* Table */}
        <div className="flex-1 min-w-0 bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Order ID", "Customer", "Items", "Total", "Date", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => {
                  const status = orderStatuses[order.id]
                  const cfg = statusConfig[status]
                  return (
                    <tr key={order.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 text-xs font-bold text-indigo-400">{order.id}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                            {order.customerName.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-zinc-200 truncate">{order.customerName}</p>
                            <p className="text-[10px] text-zinc-600 truncate">{order.customerEmail}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {order.items.slice(0, 2).map(item => (
                            <img key={item.productId} src={item.image} alt="" className="w-8 h-8 rounded-lg object-cover bg-zinc-800" />
                          ))}
                          {order.items.length > 2 && <div className="w-8 h-8 rounded-lg bg-zinc-800 text-[10px] font-bold text-zinc-400 flex items-center justify-center">+{order.items.length - 2}</div>}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-black text-zinc-100">${order.total.toLocaleString()}</td>
                      <td className="px-4 py-3 text-xs text-zinc-500">{order.date}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.color}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)} className="w-7 h-7 rounded-lg bg-zinc-800 text-zinc-400 hover:text-indigo-400 hover:bg-indigo-500/10 flex items-center justify-center transition-all">
                          <Eye size={13} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order detail modal */}
        {selectedOrder && (
          <div className="w-80 shrink-0 bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-zinc-100">{selectedOrder.id}</h3>
              <button onClick={() => setSelectedOrder(null)} className="w-7 h-7 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center"><X size={14} /></button>
            </div>

            {/* Update status */}
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Update Status</p>
              <div className="relative">
                <select value={orderStatuses[selectedOrder.id]} onChange={e => updateStatus(selectedOrder.id, e.target.value as OrderStatus)} className="w-full h-9 pl-3 pr-7 bg-zinc-800 border border-white/[0.08] rounded-xl text-sm text-zinc-200 outline-none appearance-none cursor-pointer">
                  {(Object.entries(statusConfig) as [OrderStatus, typeof statusConfig[OrderStatus]][]).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" />
              </div>
            </div>

            {/* Customer */}
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Customer</p>
              <div className="flex items-center gap-3 bg-zinc-800/50 rounded-xl p-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white">
                  {selectedOrder.customerName.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-100">{selectedOrder.customerName}</p>
                  <p className="text-xs text-zinc-500 truncate">{selectedOrder.customerEmail}</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Items</p>
              <div className="space-y-2">
                {selectedOrder.items.map(item => (
                  <div key={item.productId} className="flex items-center gap-3 bg-zinc-800/50 rounded-xl p-2.5">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-zinc-700" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-zinc-200 truncate">{item.name}</p>
                      <p className="text-[10px] text-zinc-500">Qty: {item.qty}</p>
                    </div>
                    <p className="text-xs font-bold text-zinc-100 shrink-0">${item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="border-t border-white/[0.06] pt-3 space-y-1.5">
              <div className="flex justify-between text-xs"><span className="text-zinc-500">Shipping</span><span className="text-green-400">Free</span></div>
              <div className="flex justify-between text-sm font-black"><span className="text-zinc-300">Total</span><span className="text-zinc-50">${selectedOrder.total.toLocaleString()}</span></div>
            </div>

            {/* Addresses */}
            <div className="space-y-2">
              <div className="bg-zinc-800/50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Shipping Address</p>
                <p className="text-xs text-zinc-400">{selectedOrder.shippingAddress}</p>
              </div>
              <div className="bg-zinc-800/50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Payment</p>
                <p className="text-xs text-zinc-400">{selectedOrder.paymentMethod}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
