import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package, AlertTriangle, ArrowRight, Plus, FileText, Megaphone } from "lucide-react"
import { revenueData, dailyOrders, orders, customers, products } from "../../data/mockData"

interface Props { onNavigate: (page: string) => void }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-xs text-zinc-500 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-sm font-bold" style={{ color: p.color }}>
          {p.dataKey === "revenue" ? `$${p.value.toLocaleString()}` : p.value}
        </p>
      ))}
    </div>
  )
}

export default function Dashboard({ onNavigate }: Props) {
  const kpis = [
    { label: "Total Revenue", value: "$1.31M", change: +23.4, icon: <DollarSign size={20} />, color: "indigo", sub: "This year" },
    { label: "Total Orders", value: "8,196", change: +18.1, icon: <ShoppingBag size={20} />, color: "violet", sub: "This year" },
    { label: "Customers", value: "9,100", change: +41.2, icon: <Users size={20} />, color: "cyan", sub: "Total active" },
    { label: "Products", value: "10", change: -2.1, icon: <Package size={20} />, color: "amber", sub: "In catalog" },
  ]

  const colorMap: Record<string, string> = {
    indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  }

  const lowStock = products.filter(p => p.stock < 50)

  const statusColor: Record<string, string> = {
    pending: "bg-amber-500/15 text-amber-400",
    processing: "bg-blue-500/15 text-blue-400",
    shipped: "bg-indigo-500/15 text-indigo-400",
    delivered: "bg-green-500/15 text-green-400",
    cancelled: "bg-red-500/15 text-red-400",
  }

  return (
    <div className="space-y-5">
      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => (
          <div key={kpi.label} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.10] transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${colorMap[kpi.color]}`}>
                {kpi.icon}
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${kpi.change > 0 ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                {kpi.change > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {Math.abs(kpi.change)}%
              </div>
            </div>
            <p className="text-2xl font-black text-zinc-50 mb-0.5">{kpi.value}</p>
            <p className="text-xs font-medium text-zinc-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-[1fr_300px] gap-4">
        {/* Revenue chart */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Revenue Overview</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Monthly revenue for 2024</p>
            </div>
            <button onClick={() => onNavigate("analytics")} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors flex items-center gap-1">
              Full report <ArrowRight size={12} />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders by day */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-zinc-100 mb-1">Daily Orders</h3>
          <p className="text-xs text-zinc-500 mb-4">This week</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyOrders} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent orders + Customers */}
      <div className="grid lg:grid-cols-[1fr_340px] gap-4">
        {/* Recent orders */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-zinc-100">Recent Orders</h3>
            <button onClick={() => onNavigate("orders")} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Order", "Customer", "Total", "Status"].map(h => (
                    <th key={h} className="text-left pb-3 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map(order => (
                  <tr key={order.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 font-bold text-indigo-400 text-xs">{order.id}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                          {order.customerName.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="text-xs text-zinc-300 truncate">{order.customerName}</span>
                      </div>
                    </td>
                    <td className="py-3 text-xs font-bold text-zinc-200">${order.total.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColor[order.status]}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="space-y-4">
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={16} className="text-amber-400" />
              <h3 className="text-sm font-bold text-zinc-100">Low Stock Alerts</h3>
            </div>
            <div className="space-y-3">
              {lowStock.slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover bg-zinc-800 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-zinc-200 truncate">{p.name}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${p.stock < 20 ? "bg-red-500" : p.stock < 50 ? "bg-amber-500" : "bg-green-500"}`} style={{ width: `${Math.min(100, (p.stock / 200) * 100)}%` }} />
                      </div>
                      <span className={`text-[10px] font-bold shrink-0 ${p.stock < 20 ? "text-red-400" : "text-amber-400"}`}>{p.stock}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            <h3 className="text-sm font-bold text-zinc-100 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Add Product", icon: <Plus size={14} />, page: "products" },
                { label: "New Order", icon: <ShoppingBag size={14} />, page: "orders" },
                { label: "Report", icon: <FileText size={14} />, page: "analytics" },
                { label: "Campaign", icon: <Megaphone size={14} />, page: "customers" },
              ].map(action => (
                <button key={action.label} onClick={() => onNavigate(action.page)} className="flex items-center gap-2 h-10 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-white/[0.04] text-xs font-medium text-zinc-300 hover:text-zinc-100 transition-all">
                  <span className="text-indigo-400">{action.icon}</span> {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent customers */}
      <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-zinc-100">Recent Customers</h3>
          <button onClick={() => onNavigate("customers")} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">View all →</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {customers.slice(0, 4).map(c => (
            <div key={c.id} className="flex items-center gap-3 bg-zinc-800/40 rounded-xl p-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">{c.avatar}</div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-200 truncate">{c.name}</p>
                <p className="text-xs text-zinc-500">{c.orderCount} orders · ${c.totalSpent.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
