import { useState } from "react"
import { LayoutDashboard, Users, ShoppingBag, Package, Box, MessageSquare, BarChart2, Zap, Bell, Search, Menu, X, LogOut, ChevronRight, Settings } from "lucide-react"

interface Props {
  children: React.ReactNode
  currentPage: string
  onNavigate: (page: string) => void
  onSwitchToCustomer: () => void
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { id: "customers", label: "Customers", icon: <Users size={18} /> },
  { id: "orders", label: "Orders", icon: <ShoppingBag size={18} /> },
  { id: "inventory", label: "Inventory", icon: <Box size={18} /> },
  { id: "products", label: "Products", icon: <Package size={18} /> },
  { id: "support", label: "Support", icon: <MessageSquare size={18} /> },
  { id: "analytics", label: "Analytics", icon: <BarChart2 size={18} /> },
]

export default function AdminLayout({ children, currentPage, onNavigate, onSwitchToCustomer }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const pageName = navItems.find(n => n.id === currentPage)?.label ?? "Dashboard"

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={`h-full flex flex-col bg-zinc-900 border-r border-white/[0.06] transition-all duration-300 ${!mobile && collapsed ? "w-16" : "w-60"}`}>
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-white/[0.06] shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {(!collapsed || mobile) && (
            <div className="overflow-hidden">
              <p className="text-sm font-black text-zinc-50 leading-none">Kinbo</p>
              <p className="text-[10px] text-zinc-500 font-medium">Admin CRM</p>
            </div>
          )}
        </div>
        {!mobile && (
          <button onClick={() => setCollapsed(!collapsed)} className="ml-auto w-6 h-6 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-white/5 flex items-center justify-center transition-all">
            <ChevronRight size={14} className={`transition-transform ${collapsed ? "" : "rotate-180"}`} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => { onNavigate(item.id); if (mobile) setMobileOpen(false) }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
              currentPage === item.id
                ? "bg-indigo-500/15 text-indigo-400"
                : "text-zinc-500 hover:text-zinc-100 hover:bg-white/5"
            } ${collapsed && !mobile ? "justify-center" : ""}`}
            title={collapsed && !mobile ? item.label : undefined}
          >
            <span className={`shrink-0 ${currentPage === item.id ? "text-indigo-400" : ""}`}>{item.icon}</span>
            {(!collapsed || mobile) && <span className="text-sm font-medium">{item.label}</span>}
            {(!collapsed || mobile) && currentPage === item.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.06] space-y-1 shrink-0">
        <button onClick={onSwitchToCustomer} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:text-zinc-100 hover:bg-white/5 transition-all ${collapsed && !mobile ? "justify-center" : ""}`}>
          <Zap size={16} className="shrink-0" />
          {(!collapsed || mobile) && <span className="text-xs font-medium">View Store</span>}
        </button>
        <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:text-zinc-100 hover:bg-white/5 transition-all ${collapsed && !mobile ? "justify-center" : ""}`}>
          <Settings size={16} className="shrink-0" />
          {(!collapsed || mobile) && <span className="text-xs font-medium">Settings</span>}
        </button>
        <div className={`flex items-center gap-3 px-3 py-2.5 ${collapsed && !mobile ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">SC</div>
          {(!collapsed || mobile) && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-zinc-200 truncate">Sarah Chen</p>
              <p className="text-[10px] text-zinc-500 truncate">Admin</p>
            </div>
          )}
          {(!collapsed || mobile) && (
            <button className="shrink-0 text-zinc-600 hover:text-red-400 transition-colors"><LogOut size={14} /></button>
          )}
        </div>
      </div>
    </aside>
  )

  return (
    <div className="h-screen flex bg-zinc-950 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex h-full">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative w-60 h-full shadow-2xl">
            <Sidebar mobile />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex items-center gap-4 px-4 sm:px-6 border-b border-white/[0.06] bg-zinc-950/80 backdrop-blur-sm shrink-0">
          <button onClick={() => setMobileOpen(true)} className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-colors">
            <Menu size={18} />
          </button>
          <div>
            <h1 className="text-base font-black text-zinc-50">{pageName}</h1>
          </div>
          <div className="flex-1 max-w-xs hidden sm:block">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
              <input placeholder="Search…" className="w-full h-8 pl-8 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-xs text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <button className="relative w-9 h-9 rounded-xl hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors">
              <Bell size={17} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white ml-1">SC</div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
