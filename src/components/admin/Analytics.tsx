import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingBag, Package } from "lucide-react"
import { revenueData, dailyOrders, categoryData, topProducts } from "../../data/mockData"

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-xs text-zinc-500 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-sm font-bold" style={{ color: p.color || "#6366f1" }}>
          {p.name === "revenue" || p.dataKey === "revenue" ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export default function Analytics() {
  const kpis = [
    { label: "Total Revenue", value: "$1.31M", change: +23.4, icon: <DollarSign size={18} /> },
    { label: "Total Orders", value: "8,196", change: +18.1, icon: <ShoppingBag size={18} /> },
    { label: "New Customers", value: "9,100", change: +41.2, icon: <Users size={18} /> },
    { label: "Avg. Order Value", value: "$160", change: +4.8, icon: <Package size={18} /> },
  ]

  const RADIAN = Math.PI / 180
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const r = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + r * Math.cos(-midAngle * RADIAN)
    const y = cy + r * Math.sin(-midAngle * RADIAN)
    return percent > 0.08 ? (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    ) : null
  }

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => (
          <div key={kpi.label} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">{kpi.icon}</div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${kpi.change > 0 ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                {kpi.change > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {Math.abs(kpi.change)}%
              </div>
            </div>
            <p className="text-2xl font-black text-zinc-50">{kpi.value}</p>
            <p className="text-xs text-zinc-500 mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue + Customer Growth */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Revenue trend */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Revenue Trend</h3>
              <p className="text-xs text-zinc-500">Jan – Dec 2024</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-black text-zinc-50">$1.31M</p>
              <p className="text-xs text-green-400">+23.4% YoY</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Customer growth */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-zinc-100">Customer Growth</h3>
              <p className="text-xs text-zinc-500">Cumulative new customers</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-black text-zinc-50">9,100</p>
              <p className="text-xs text-green-400">+41.2% YoY</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="cust" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v.toLocaleString()} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="customers" name="customers" stroke="#06b6d4" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders + Category Sales */}
      <div className="grid lg:grid-cols-[1fr_300px] gap-4">
        {/* Monthly orders */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-zinc-100 mb-1">Monthly Orders</h3>
          <p className="text-xs text-zinc-500 mb-4">Order volume per month</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="orders" name="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category sales donut */}
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-zinc-100 mb-1">Category Sales</h3>
          <p className="text-xs text-zinc-500 mb-2">Revenue by category</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" labelLine={false} label={renderCustomLabel}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ background: "#18181b", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {categoryData.map(cat => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.color }} />
                  <span className="text-zinc-400">{cat.name}</span>
                </div>
                <span className="font-bold text-zinc-300">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top products */}
      <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
        <h3 className="text-sm font-bold text-zinc-100 mb-4">Top Products by Revenue</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px]">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["#", "Product", "Revenue", "Units Sold", "Change"].map(h => (
                  <th key={h} className="text-left pb-3 px-1 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProducts.map(p => (
                <tr key={p.rank} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-1 text-sm font-black text-zinc-600">#{p.rank}</td>
                  <td className="py-3 px-1 text-sm font-semibold text-zinc-200">{p.name}</td>
                  <td className="py-3 px-1 text-sm font-black text-zinc-100">${p.revenue.toLocaleString()}</td>
                  <td className="py-3 px-1 text-sm text-zinc-400">{p.units} units</td>
                  <td className="py-3 px-1">
                    <span className={`flex items-center gap-1 text-xs font-bold ${p.change > 0 ? "text-green-400" : "text-red-400"}`}>
                      {p.change > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {Math.abs(p.change)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
