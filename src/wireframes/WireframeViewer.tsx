import { useState, useEffect, useCallback, useRef } from "react"
import {
  WireLanding, WireLogin, WireRegister, WireCatalog,
  WireProductDetails, WireCart, WireCheckout, WireOrderHistory, WireUserProfile,
} from "./CustomerWires"
import {
  WireDashboard, WireCustomers, WireOrders, WireInventory,
  WireProducts, WireSupport, WireAnalytics,
} from "./AdminWires"

export type WireCompProps = {
  onNavigate?: (id: string) => void
  protoMode?: boolean
  cartCount?: number
  onAddToCart?: () => void
}

type WireComponent = React.ComponentType<WireCompProps>

const FRAMES: { group: string; items: { id: string; label: string; Component: WireComponent }[] }[] = [
  {
    group: "Customer Flows",
    items: [
      { id: "landing",        label: "Landing Page",     Component: WireLanding as WireComponent },
      { id: "login",          label: "Login",            Component: WireLogin as WireComponent },
      { id: "register",       label: "Register",         Component: WireRegister as WireComponent },
      { id: "catalog",        label: "Product Catalog",  Component: WireCatalog as WireComponent },
      { id: "product-detail", label: "Product Details",  Component: WireProductDetails as WireComponent },
      { id: "cart",           label: "Shopping Cart",    Component: WireCart as WireComponent },
      { id: "checkout",       label: "Checkout",         Component: WireCheckout as WireComponent },
      { id: "order-history",  label: "Order History",    Component: WireOrderHistory as WireComponent },
      { id: "profile",        label: "User Profile",     Component: WireUserProfile as WireComponent },
    ],
  },
  {
    group: "Admin CRM",
    items: [
      { id: "dashboard",  label: "Dashboard",           Component: WireDashboard as WireComponent },
      { id: "customers",  label: "Customer Management", Component: WireCustomers as WireComponent },
      { id: "orders",     label: "Order Management",    Component: WireOrders as WireComponent },
      { id: "inventory",  label: "Inventory",           Component: WireInventory as WireComponent },
      { id: "products",   label: "Product Management",  Component: WireProducts as WireComponent },
      { id: "support",    label: "Support Tickets",     Component: WireSupport as WireComponent },
      { id: "analytics",  label: "Analytics",           Component: WireAnalytics as WireComponent },
    ],
  },
]

const ALL_ITEMS = FRAMES.flatMap(g => g.items)

// ─── Toolbar button ───────────────────────────────────────────────────────────
const TB = ({
  label, onClick, active, disabled,
}: { label: string; onClick?: () => void; active?: boolean; disabled?: boolean }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      height: 28, padding: "0 10px",
      borderRadius: 8,
      border: `1px solid ${active ? "#666" : "#333"}`,
      backgroundColor: active ? "#333" : disabled ? "#1A1A1A" : "#222",
      color: active ? "#EEE" : disabled ? "#3A3A3A" : "#AAA",
      fontSize: 10, cursor: disabled ? "default" : "pointer",
      fontFamily: "'DM Mono', monospace",
      transition: "all 0.15s ease",
    }}
  >{label}</button>
)

export default function WireframeViewer({ onExit }: { onExit: () => void }) {
  const [activeId,     setActiveId]     = useState("landing")
  const [displayId,    setDisplayId]    = useState("landing")
  const [transitioning, setTransitioning] = useState(false)
  const [zoom,         setZoom]         = useState(0.65)
  const [protoMode,    setProtoMode]    = useState(true)
  const [cartCount,    setCartCount]    = useState(0)
  const transRef = useRef(false)

  const navigateTo = useCallback((id: string) => {
    if (!id || transRef.current) return
    const target = ALL_ITEMS.find(i => i.id === id)
    if (!target) return
    if (id === displayId) return

    transRef.current = true
    setTransitioning(true)

    const t1 = setTimeout(() => {
      setDisplayId(id)
      setActiveId(id)
      const t2 = setTimeout(() => {
        setTransitioning(false)
        transRef.current = false
      }, 200)
      return () => clearTimeout(t2)
    }, 160)
    return () => { clearTimeout(t1) }
  }, [displayId])

  const addToCart = useCallback(() => {
    setCartCount(c => c + 1)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const idx = ALL_ITEMS.findIndex(i => i.id === displayId)
      if ((e.key === "ArrowRight" || e.key === "ArrowDown") && idx < ALL_ITEMS.length - 1) {
        navigateTo(ALL_ITEMS[idx + 1].id)
      }
      if ((e.key === "ArrowLeft" || e.key === "ArrowUp") && idx > 0) {
        navigateTo(ALL_ITEMS[idx - 1].id)
      }
    }
    window.addEventListener("keydown", handle)
    return () => window.removeEventListener("keydown", handle)
  }, [displayId, navigateTo])

  const displayItem  = ALL_ITEMS.find(i => i.id === displayId)!
  const displayIndex = ALL_ITEMS.findIndex(i => i.id === displayId)
  const prev = displayIndex > 0 ? ALL_ITEMS[displayIndex - 1] : null
  const next = displayIndex < ALL_ITEMS.length - 1 ? ALL_ITEMS[displayIndex + 1] : null
  const sectionLabel = FRAMES.find(g => g.items.some(i => i.id === displayId))?.group ?? ""

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif", backgroundColor: "#111111", color: "#EEEEEE" }}
    >
      {/* ── Top toolbar ─────────────────────────────────────────────────── */}
      <header
        className="flex items-center gap-2.5 px-4 flex-shrink-0"
        style={{ height: 48, borderBottom: "1px solid #272727", backgroundColor: "#181818" }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 mr-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: "#2A2A2A", color: "#AAA" }}
          >W</div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#CCCCCC", fontFamily: "'DM Mono', monospace" }}>
            Kinbo Wireframes
          </span>
        </div>

        {/* Frame counter */}
        <span style={{ fontSize: 11, color: "#555", fontFamily: "'DM Mono', monospace" }}>
          {displayIndex + 1} / {ALL_ITEMS.length}
        </span>

        <div style={{ flex: 1 }} />

        {/* Proto mode */}
        <div
          className="flex items-center gap-2 mr-2 cursor-pointer select-none"
          onClick={() => setProtoMode(p => !p)}
          style={{ padding: "0 10px", height: 28, borderRadius: 8, border: `1px solid ${protoMode ? "#555" : "#333"}`, backgroundColor: protoMode ? "#2A2A2A" : "#1A1A1A", transition: "all 0.2s ease" }}
        >
          {protoMode && (
            <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#AAAAAA", animation: "protoPulse 1.5s ease-in-out infinite" }} />
          )}
          <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: protoMode ? "#DDD" : "#555" }}>
            {protoMode ? "Proto ON" : "Proto OFF"}
          </span>
        </div>

        {/* Cart count */}
        {cartCount > 0 && (
          <div
            className="flex items-center gap-1.5 mr-1 cursor-pointer"
            onClick={() => navigateTo("cart")}
            style={{ padding: "0 8px", height: 28, borderRadius: 8, border: "1px solid #333", backgroundColor: "#222" }}
          >
            <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: "#AAA" }}>🛒</span>
            <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: "#EEE", fontWeight: 700 }}>{cartCount}</span>
          </div>
        )}

        {/* Zoom */}
        <div className="flex items-center gap-1.5 mr-2">
          <TB label="−" onClick={() => setZoom(z => Math.max(0.3, +(z - 0.05).toFixed(2)))} />
          <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: "#777", width: 36, textAlign: "center" }}>
            {Math.round(zoom * 100)}%
          </span>
          <TB label="+" onClick={() => setZoom(z => Math.min(1.2, +(z + 0.05).toFixed(2)))} />
          <TB label="FIT" onClick={() => setZoom(0.65)} />
        </div>

        {/* Navigation */}
        <TB label="← Prev" onClick={() => prev && navigateTo(prev.id)} disabled={!prev} />
        <TB label="Next →" onClick={() => next && navigateTo(next.id)} disabled={!next} />

        {/* Exit */}
        <button
          onClick={onExit}
          style={{
            height: 28, padding: "0 14px", marginLeft: 8,
            borderRadius: 8, border: "1px solid #444", backgroundColor: "#2A2A2A",
            color: "#CCC", fontSize: 10, fontWeight: 600, cursor: "pointer",
            fontFamily: "'DM Mono', monospace",
          }}
        >✕ Exit</button>
      </header>

      {/* ── Main area ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">

        {/* Left sidebar */}
        <nav
          className="flex-shrink-0 overflow-y-auto"
          style={{ width: 224, borderRight: "1px solid #272727", backgroundColor: "#141414", paddingTop: 8, paddingBottom: 16 }}
        >
          {FRAMES.map(group => (
            <div key={group.group} style={{ marginBottom: 12 }}>
              <div style={{ padding: "8px 16px 4px", fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#444", fontFamily: "'DM Mono', monospace" }}>
                {group.group}
              </div>
              {group.items.map((item, i) => {
                const isActive = item.id === displayId
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      width: "100%", padding: "6px 16px",
                      fontSize: 11, fontWeight: isActive ? 600 : 400,
                      color: isActive ? "#EEEEEE" : "#666",
                      backgroundColor: isActive ? "#252525" : "transparent",
                      border: "none", textAlign: "left", cursor: "pointer",
                      borderLeft: isActive ? "2px solid #999" : "2px solid transparent",
                      transition: "all 0.12s ease",
                    }}
                  >
                    <span style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", color: isActive ? "#888" : "#333", width: 14, textAlign: "right", flexShrink: 0 }}>
                      {group.items.indexOf(item) + 1 + (group.group === "Admin CRM" ? 9 : 0)}
                    </span>
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Canvas */}
        <main
          className="flex-1 overflow-auto"
          style={{ backgroundColor: "#0D0D0D", backgroundImage: "radial-gradient(circle, #1E1E1E 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        >
          <div style={{ padding: "36px 48px 80px", minHeight: "100%" }}>

            {/* Frame header */}
            <div style={{ marginBottom: 14, display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#555", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {sectionLabel}
              </span>
              <span style={{ fontSize: 10, color: "#333", fontFamily: "'DM Mono', monospace" }}>›</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#BBBBBB" }}>{displayItem.label}</span>
              <span style={{ fontSize: 9, color: "#3A3A3A", fontFamily: "'DM Mono', monospace", marginLeft: 8 }}>
                1440px · Desktop
              </span>
              {protoMode && (
                <span style={{ fontSize: 9, color: "#777", fontFamily: "'DM Mono', monospace", marginLeft: 4, border: "1px solid #444", borderRadius: 4, padding: "1px 6px" }}>
                  interactions active
                </span>
              )}
            </div>

            {/* Frame container */}
            <div
              style={{
                width: 1440,
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.05), 0 24px 80px rgba(0,0,0,0.7)",
                borderRadius: 4,
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
                // Account for scale to avoid clipping canvas
                marginBottom: `calc((${zoom} - 1) * 100% + 40px)`,
              }}
            >
              {/* Transition wrapper */}
              <div
                style={{
                  opacity: transitioning ? 0 : 1,
                  transform: transitioning ? "translateY(-8px) scale(0.995)" : "translateY(0) scale(1)",
                  transition: "opacity 0.18s ease, transform 0.18s ease",
                  willChange: "opacity, transform",
                }}
              >
                <displayItem.Component
                  onNavigate={navigateTo}
                  protoMode={protoMode}
                  cartCount={cartCount}
                  onAddToCart={addToCart}
                />
              </div>
            </div>

          </div>
        </main>

        {/* Right properties panel */}
        <aside
          className="flex-shrink-0 overflow-y-auto"
          style={{ width: 200, borderLeft: "1px solid #272727", backgroundColor: "#141414", padding: "16px 14px" }}
        >
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#444", fontFamily: "'DM Mono', monospace", marginBottom: 10 }}>Frame</div>
          {[
            ["Name",     displayItem.label],
            ["Width",    "1440px"],
            ["Height",   "Auto"],
            ["Index",    `${displayIndex + 1} of ${ALL_ITEMS.length}`],
            ["Section",  sectionLabel],
            ["Fidelity", "Lo-fi"],
            ["Proto",    protoMode ? "Active" : "Off"],
            ["Cart",     String(cartCount)],
          ].map(([key, val]) => (
            <div key={key} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 8, color: "#444", fontFamily: "'DM Mono', monospace", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.07em" }}>{key}</div>
              <div style={{ fontSize: 10, color: "#777", fontFamily: "'DM Mono', monospace" }}>{val}</div>
            </div>
          ))}

          <div style={{ height: 1, backgroundColor: "#222", margin: "12px 0" }} />

          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#444", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>All Frames</div>
          {ALL_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                width: "100%", padding: "4px 0",
                fontSize: 10, color: item.id === displayId ? "#CCC" : "#4A4A4A",
                backgroundColor: "transparent", border: "none",
                textAlign: "left", cursor: "pointer",
                fontFamily: "'DM Mono', monospace",
                transition: "color 0.1s ease",
              }}
            >
              <span style={{ color: item.id === displayId ? "#777" : "#2E2E2E", width: 14, textAlign: "right", flexShrink: 0 }}>{i + 1}</span>
              {item.label}
            </button>
          ))}
        </aside>
      </div>

      {/* ── Status bar ─────────────────────────────────────────────────── */}
      <footer
        className="flex items-center gap-4 px-4 flex-shrink-0"
        style={{ height: 28, borderTop: "1px solid #1A1A1A", backgroundColor: "#111" }}
      >
        <span style={{ fontSize: 10, color: "#3A3A3A", fontFamily: "'DM Mono', monospace" }}>
          Kinbo · 16 frames · lo-fi prototype
        </span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 10, color: "#3A3A3A", fontFamily: "'DM Mono', monospace" }}>
          ← → keys to navigate · scroll to pan
        </span>
      </footer>

      <style>{`
        @keyframes protoPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </div>
  )
}
