import { ShoppingCart, Search, User, Bell, Menu, X, Zap } from "lucide-react"
import { useState } from "react"

interface Props {
  onNavigate: (page: string) => void
  currentPage: string
  cartCount: number
}

export default function CustomerNav({ onNavigate, currentPage, cartCount }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const navLinks = [
    { label: "Home", page: "landing" },
    { label: "Shop", page: "catalog" },
    { label: "Orders", page: "order-history" },
    { label: "Profile", page: "profile" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06]" style={{ background: "rgba(9,9,11,0.85)", backdropFilter: "blur(20px)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button onClick={() => onNavigate("landing")} className="flex items-center gap-2 font-bold text-xl tracking-tight shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-zinc-50">Kinbo</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => onNavigate(link.page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                currentPage === link.page
                  ? "text-indigo-400 bg-indigo-500/10"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Search (desktop) */}
        <div className="hidden md:flex flex-1 max-w-xs">
          {searchOpen ? (
            <div className="flex items-center w-full bg-zinc-900 border border-white/10 rounded-xl px-3 gap-2">
              <Search size={16} className="text-zinc-500 shrink-0" />
              <input autoFocus className="flex-1 bg-transparent py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-600" placeholder="Search products..." onBlur={() => setSearchOpen(false)} />
              <button onClick={() => setSearchOpen(false)}><X size={14} className="text-zinc-500" /></button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-900 border border-white/[0.06] rounded-xl px-3 py-2 hover:border-white/10 transition-all w-full">
              <Search size={16} />
              <span>Search…</span>
              <span className="ml-auto text-xs border border-white/10 rounded px-1.5 py-0.5">⌘K</span>
            </button>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <button className="relative w-9 h-9 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center text-zinc-400 hover:text-zinc-100 md:hidden" onClick={() => setSearchOpen(!searchOpen)}>
            <Search size={18} />
          </button>
          <button className="relative w-9 h-9 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center text-zinc-400 hover:text-zinc-100">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
          </button>
          <button onClick={() => onNavigate("cart")} className="relative w-9 h-9 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center text-zinc-400 hover:text-zinc-100">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-indigo-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{cartCount}</span>
            )}
          </button>
          <button onClick={() => onNavigate("login")} className="hidden sm:flex ml-1 items-center gap-2 h-9 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-colors">
            <User size={15} />
            Sign In
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-9 h-9 rounded-xl hover:bg-white/5 flex items-center justify-center text-zinc-400">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-zinc-950 px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button key={link.page} onClick={() => { onNavigate(link.page); setMenuOpen(false) }} className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${currentPage === link.page ? "text-indigo-400 bg-indigo-500/10" : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"}`}>
              {link.label}
            </button>
          ))}
          {searchOpen && (
            <div className="flex items-center mt-2 bg-zinc-900 border border-white/10 rounded-xl px-3 gap-2">
              <Search size={16} className="text-zinc-500 shrink-0" />
              <input autoFocus className="flex-1 bg-transparent py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-600" placeholder="Search products..." />
            </div>
          )}
        </div>
      )}
    </header>
  )
}
