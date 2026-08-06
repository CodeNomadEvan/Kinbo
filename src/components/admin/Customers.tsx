import { useState } from "react"
import { Search, Filter, X, Mail, Phone, MapPin, ShoppingBag, Calendar, TrendingUp, ChevronDown } from "lucide-react"
import { customers, orders } from "../../data/mockData"

const statusColors = {
  active: "bg-green-500/15 text-green-400",
  inactive: "bg-zinc-700/50 text-zinc-400",
  vip: "bg-violet-500/15 text-violet-400",
}

export default function Customers() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null)
  const [sortBy, setSortBy] = useState("totalSpent")

  const filtered = customers
    .filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()))
    .filter(c => statusFilter === "all" || c.status === statusFilter)
    .sort((a, b) => sortBy === "totalSpent" ? b.totalSpent - a.totalSpent : sortBy === "orderCount" ? b.orderCount - a.orderCount : a.name.localeCompare(b.name))

  const customerOrders = selectedCustomer ? orders.filter(o => o.customerId === selectedCustomer.id) : []

  return (
    <div className="h-full flex gap-5 min-h-0">
      {/* Table panel */}
      <div className="flex-1 min-w-0 flex flex-col gap-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers…" className="w-full h-9 pl-9 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-sm text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["all", "active", "vip", "inactive"].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} className={`h-9 px-3 rounded-xl text-xs font-semibold capitalize transition-all ${statusFilter === s ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" : "bg-zinc-900 border border-white/[0.06] text-zinc-500 hover:text-zinc-300"}`}>{s}</button>
            ))}
            <div className="relative">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="h-9 pl-3 pr-7 bg-zinc-900 border border-white/[0.06] rounded-xl text-xs font-medium text-zinc-400 outline-none appearance-none cursor-pointer">
                <option value="totalSpent">Sort: Revenue</option>
                <option value="orderCount">Sort: Orders</option>
                <option value="name">Sort: Name</option>
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Customers", value: customers.length, color: "text-indigo-400" },
            { label: "VIP Members", value: customers.filter(c => c.status === "vip").length, color: "text-violet-400" },
            { label: "Avg. Spend", value: `$${Math.round(customers.reduce((s, c) => s + c.totalSpent, 0) / customers.length).toLocaleString()}`, color: "text-cyan-400" },
          ].map(stat => (
            <div key={stat.label} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-4 text-center">
              <p className={`text-xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden flex-1">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Customer", "Location", "Orders", "Total Spent", "Status", "Last Order"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id} onClick={() => setSelectedCustomer(selectedCustomer?.id === c.id ? null : c)} className="border-b border-white/[0.03] hover:bg-white/[0.02] cursor-pointer transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">{c.avatar}</div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-200 group-hover:text-zinc-50 transition-colors">{c.name}</p>
                          <p className="text-xs text-zinc-600">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-400">{c.location}</td>
                    <td className="px-4 py-3 text-xs font-bold text-zinc-300">{c.orderCount}</td>
                    <td className="px-4 py-3 text-sm font-black text-zinc-100">${c.totalSpent.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full capitalize ${statusColors[c.status]}`}>{c.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-500">{c.lastOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Profile drawer */}
      {selectedCustomer && (
        <div className="w-80 shrink-0 flex flex-col gap-4">
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-white">{selectedCustomer.avatar}</div>
                <div>
                  <p className="text-sm font-bold text-zinc-100">{selectedCustomer.name}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${statusColors[selectedCustomer.status]}`}>{selectedCustomer.status}</span>
                </div>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="w-7 h-7 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors"><X size={14} /></button>
            </div>

            <div className="space-y-2.5 mb-5">
              {[
                { icon: <Mail size={13} />, value: selectedCustomer.email },
                { icon: <Phone size={13} />, value: selectedCustomer.phone },
                { icon: <MapPin size={13} />, value: selectedCustomer.location },
                { icon: <Calendar size={13} />, value: `Joined ${selectedCustomer.joinDate}` },
              ].map(({ icon, value }) => (
                <div key={value} className="flex items-center gap-2.5 text-xs text-zinc-400">
                  <span className="text-zinc-600 shrink-0">{icon}</span>
                  {value}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Total Spent", value: `$${selectedCustomer.totalSpent.toLocaleString()}`, icon: <TrendingUp size={14} />, color: "text-indigo-400" },
                { label: "Orders", value: selectedCustomer.orderCount, icon: <ShoppingBag size={14} />, color: "text-violet-400" },
              ].map(stat => (
                <div key={stat.label} className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className={`flex justify-center mb-1 ${stat.color}`}>{stat.icon}</div>
                  <p className={`text-base font-black ${stat.color}`}>{stat.value}</p>
                  <p className="text-[10px] text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5 flex-1">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Purchase History</h3>
            {customerOrders.length === 0 ? (
              <p className="text-xs text-zinc-600 text-center py-4">No orders found</p>
            ) : (
              <div className="space-y-2">
                {customerOrders.map(order => (
                  <div key={order.id} className="flex items-center gap-3 bg-zinc-800/40 rounded-xl p-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-indigo-400">{order.id}</p>
                      <p className="text-[10px] text-zinc-600">{order.date}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-zinc-200">${order.total.toLocaleString()}</p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${order.status === "delivered" ? "bg-green-500/15 text-green-400" : "bg-amber-500/15 text-amber-400"}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
