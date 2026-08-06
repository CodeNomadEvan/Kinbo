// Wireframe primitives — grayscale, interactive prototype edition
import { useState, useId } from "react"

export const W = {
  f0: "#FFFFFF", f1: "#F6F6F6", f2: "#EBEBEB", f3: "#DCDCDC", f4: "#CACACA", f5: "#ABABAB",
  dark: "#2A2A2A", darker: "#191919",
  b1: "#E8E8E8", b2: "#D4D4D4", b3: "#C0C0C0",
  t1: "#222222", t2: "#666666", t3: "#999999", t4: "#BBBBBB", t5: "#D0D0D0",
}

// ─── Base Atoms ───────────────────────────────────────────────────────────────

export const Pl = ({
  w, h, label, dark, dashed, className, onClick,
}: { w?: string | number; h?: string | number; label?: string; dark?: boolean; dashed?: boolean; className?: string; onClick?: () => void }) => (
  <div
    style={{ width: w, height: h, flexShrink: 0, cursor: onClick ? "pointer" : undefined }}
    onClick={onClick}
    className={[
      "rounded flex items-center justify-center overflow-hidden select-none transition-opacity duration-150",
      dark ? "bg-[#2A2A2A] border border-[#3C3C3C]"
           : dashed ? "bg-transparent border-2 border-dashed border-[#CCCCCC]"
           : "bg-[#E8E8E8] border border-[#D0D0D0]",
      onClick ? "hover:opacity-70 active:opacity-50" : "",
      className ?? "",
    ].join(" ")}
  >
    {label && (
      <span className={`text-[10px] font-medium text-center px-1 leading-snug font-mono ${dark ? "text-[#666]" : "text-[#AAAAAA]"}`}>
        {label}
      </span>
    )}
  </div>
)

export const Img = ({
  w, h, className, onClick, active,
}: { w?: string | number; h?: string | number; className?: string; onClick?: () => void; active?: boolean }) => (
  <div
    style={{ width: w, height: h, flexShrink: 0, cursor: onClick ? "pointer" : undefined }}
    onClick={onClick}
    className={[
      "bg-[#E0E0E0] border rounded flex items-center justify-center transition-all duration-200",
      active ? "border-[#2A2A2A] border-2 brightness-95" : "border-[#CECECE]",
      onClick ? "hover:brightness-90 cursor-pointer" : "",
      className ?? "",
    ].join(" ")}
  >
    <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
      <rect x="1" y="1" width="20" height="16" rx="2" stroke="#BABABA" strokeWidth="1.5" />
      <circle cx="7" cy="6" r="1.8" stroke="#BABABA" strokeWidth="1.5" />
      <path d="M1 13l5-5 4 4 3-3 8 5" stroke="#BABABA" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  </div>
)

export const Tx = ({
  w, h = 8, className,
}: { w?: string | number; h?: number; className?: string }) => (
  <div style={{ width: w ?? "100%", height: h, flexShrink: 0 }} className={`bg-[#E2E2E2] rounded ${className ?? ""}`} />
)

export const TxB = ({
  lines = 3, short = true, gap = 7, dark = false,
}: { lines?: number; short?: boolean; gap?: number; dark?: boolean }) => (
  <div className="flex flex-col" style={{ gap }}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        style={{ width: short && i === lines - 1 ? "65%" : "100%", height: 8, flexShrink: 0 }}
        className={`rounded ${dark ? "bg-[#555]" : "bg-[#E2E2E2]"}`}
      />
    ))}
  </div>
)

export const Hd = ({
  size = "lg", w = "100%", dark, className,
}: { size?: "xs" | "sm" | "md" | "lg" | "xl"; w?: string | number; dark?: boolean; className?: string }) => {
  const heights: Record<string, number> = { xs: 10, sm: 16, md: 22, lg: 30, xl: 42 }
  return (
    <div
      style={{ width: w, height: heights[size], flexShrink: 0 }}
      className={`rounded ${dark ? "bg-[#3C3C3C]" : "bg-[#CCCCCC]"} ${className ?? ""}`}
    />
  )
}

export const Btn = ({
  label, v = "solid", size = "md", w, className, onClick,
}: {
  label: string; v?: "solid" | "dark" | "ghost" | "outline"; size?: "sm" | "md" | "lg"
  w?: string | number; className?: string; onClick?: () => void
}) => {
  const sz: Record<string, string> = { sm: "h-7 px-3 text-[9px]", md: "h-9 px-4 text-[10px]", lg: "h-11 px-6 text-xs" }
  const styles: Record<string, string> = {
    dark:    "bg-[#2A2A2A] text-white border border-[#2A2A2A] hover:bg-[#444] hover:border-[#444]",
    ghost:   "bg-[#EBEBEB] text-[#555] hover:bg-[#D8D8D8]",
    outline: "border-2 border-[#BEBEBE] text-[#777] hover:border-[#999] hover:bg-[#F4F4F4]",
    solid:   "bg-[#D4D4D4] text-[#555] hover:bg-[#C4C4C4]",
  }
  return (
    <div
      style={{ width: w, flexShrink: 0 }}
      onClick={onClick}
      className={[
        "rounded flex items-center justify-center font-semibold cursor-pointer whitespace-nowrap select-none",
        "transition-all duration-[150ms] active:scale-95",
        sz[size], styles[v], className ?? "",
      ].join(" ")}
    >
      {label}
    </div>
  )
}

export const Inp = ({
  ph, icon, w, h = 38, className, focused, onClick,
}: { ph?: string; icon?: boolean; w?: string | number; h?: number; className?: string; focused?: boolean; onClick?: () => void }) => (
  <div
    style={{ width: w, height: h, flexShrink: 0, cursor: "text" }}
    onClick={onClick}
    className={[
      "border rounded bg-white flex items-center px-3 gap-2 transition-all duration-150",
      focused ? "border-[#2A2A2A] ring-2 ring-[#2A2A2A]/10 shadow-sm" : "border-[#D4D4D4] hover:border-[#B8B8B8]",
      className ?? "",
    ].join(" ")}
  >
    {icon && <div className="w-3.5 h-3.5 bg-[#D4D4D4] rounded flex-shrink-0" />}
    <span className="text-[10px] text-[#BBBBBB] font-mono truncate">{ph ?? "Input field"}</span>
  </div>
)

export const Sel = ({
  ph, w, className, onClick,
}: { ph?: string; w?: string | number; className?: string; onClick?: () => void }) => (
  <div
    style={{ width: w, flexShrink: 0 }}
    onClick={onClick}
    className={`h-9 border border-[#D4D4D4] rounded bg-white flex items-center px-3 justify-between cursor-pointer hover:border-[#B8B8B8] transition-all duration-150 select-none ${className ?? ""}`}
  >
    <span className="text-[10px] text-[#BBBBBB] font-mono">{ph ?? "Select…"}</span>
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 1l4 4 4-4" stroke="#CCCCCC" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  </div>
)

export const Chk = ({
  label, checked, onChange,
}: { label?: string; checked?: boolean; onChange?: () => void }) => (
  <div className="flex items-center gap-2 cursor-pointer select-none" onClick={onChange}>
    <div className={[
      "w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150",
      checked ? "bg-[#2A2A2A] border-[#2A2A2A]" : "border-[#C4C4C4] bg-white hover:border-[#888]",
    ].join(" ")}>
      {checked && (
        <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
          <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
    {label && <span className="text-[10px] text-[#888] font-mono">{label}</span>}
  </div>
)

export const Rad = ({
  label, checked, onChange,
}: { label?: string; checked?: boolean; onChange?: () => void }) => (
  <div className="flex items-center gap-2 cursor-pointer select-none" onClick={onChange}>
    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${checked ? "border-[#2A2A2A]" : "border-[#C4C4C4]"}`}>
      {checked && <div className="w-2 h-2 rounded-full bg-[#2A2A2A]" />}
    </div>
    {label && <span className="text-[10px] text-[#888] font-mono">{label}</span>}
  </div>
)

export const Hr = ({ className }: { className?: string }) => (
  <div className={`h-px bg-[#EBEBEB] flex-shrink-0 ${className ?? ""}`} />
)

export const Tag = ({
  text, v = "default", onClick,
}: { text: string; v?: "default" | "dark" | "outline"; onClick?: () => void }) => (
  <div
    onClick={onClick}
    className={[
      "h-5 px-2.5 rounded-full text-[9px] font-bold border flex items-center flex-shrink-0 whitespace-nowrap",
      v === "dark"    ? "bg-[#2A2A2A] text-white border-[#2A2A2A]"
        : v === "outline" ? "bg-white text-[#777] border-[#C4C4C4]"
        : "bg-[#EBEBEB] text-[#777] border-[#D8D8D8]",
      onClick ? "cursor-pointer hover:opacity-75 transition-opacity duration-150" : "",
    ].join(" ")}
  >{text}</div>
)

export const Stars = ({ n = 4 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {[1,2,3,4,5].map(i => (
      <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill={i <= n ? "#ABABAB" : "none"}>
        <path d="M6 1l1.3 3.9H12L8.3 7.3l1.3 3.9L6 9l-3.6 2.2 1.3-3.9L0 5.1h4.7z" stroke="#ABABAB" strokeWidth="1" />
      </svg>
    ))}
  </div>
)

export const Av = ({
  size = 32, initials, onClick,
}: { size?: number; initials?: string; onClick?: () => void }) => (
  <div
    style={{ width: size, height: size, flexShrink: 0, cursor: onClick ? "pointer" : undefined }}
    onClick={onClick}
    className={`rounded-full bg-[#D4D4D4] border border-[#C0C0C0] flex items-center justify-center transition-opacity duration-150 ${onClick ? "hover:opacity-70" : ""}`}
  >
    {initials && <span className="text-[9px] font-bold text-[#888] font-mono">{initials}</span>}
  </div>
)

export const Ico = ({
  size = 18, rounded = false, className, onClick,
}: { size?: number; rounded?: boolean; className?: string; onClick?: () => void }) => (
  <div
    style={{ width: size, height: size, flexShrink: 0, cursor: onClick ? "pointer" : undefined }}
    onClick={onClick}
    className={[
      `bg-[#D8D8D8] transition-all duration-150`,
      rounded ? "rounded-full" : "rounded",
      onClick ? "hover:bg-[#BBBBBB] active:scale-95" : "",
      className ?? "",
    ].join(" ")}
  />
)

export const Steps = ({
  steps, active = 0, onClickStep,
}: { steps: string[]; active?: number; onClickStep?: (i: number) => void }) => (
  <div className="flex items-center">
    {steps.map((step, i) => (
      <div key={step} className="flex items-center flex-1 last:flex-none">
        <div
          className={`flex items-center gap-2 flex-shrink-0 ${i < active && onClickStep ? "cursor-pointer" : ""}`}
          onClick={() => i < active && onClickStep?.(i)}
        >
          <div className={[
            "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all duration-300",
            i < active  ? "bg-[#2A2A2A] border-[#2A2A2A] text-white"
              : i === active ? "bg-white border-[#2A2A2A] text-[#2A2A2A]"
              : "bg-white border-[#D4D4D4] text-[#BBBBBB]",
          ].join(" ")}>
            {i < active ? "✓" : i + 1}
          </div>
          <span className={`text-[10px] font-medium transition-colors duration-300 ${i === active ? "text-[#2A2A2A]" : i < active ? "text-[#888]" : "text-[#C4C4C4]"}`}>{step}</span>
        </div>
        {i < steps.length - 1 && (
          <div className={`flex-1 h-px mx-3 transition-colors duration-500 ${i < active ? "bg-[#2A2A2A]" : "bg-[#E4E4E4]"}`} />
        )}
      </div>
    ))}
  </div>
)

export const ProgBar = ({
  pct, h = 6, className,
}: { pct: string | number; h?: number; className?: string }) => (
  <div style={{ height: h }} className={`bg-[#EBEBEB] rounded-full overflow-hidden ${className ?? ""}`}>
    <div
      className="h-full bg-[#ABABAB] rounded-full transition-all duration-500"
      style={{ width: typeof pct === "number" ? `${pct}%` : pct }}
    />
  </div>
)

// Chart placeholder with unique gradient IDs
export const Chart = ({
  h = 200, w, type = "area",
}: { h?: number; w?: string | number; type?: "area" | "bar" | "line" | "pie" | "donut" }) => {
  const uid = useId().replace(/:/g, "")
  const gradId = `wGrad_${uid}`
  return (
    <div
      style={{ height: h, width: w }}
      className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden flex items-center justify-center relative"
    >
      <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-0">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ABABAB" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ABABAB" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[40,80,120,160].map(y => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#EBEBEB" strokeWidth="1" />)}
        {[50,100,150,200,250,300,350].map(x => <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#EBEBEB" strokeWidth="1" />)}
        {type === "area" && (
          <>
            <path d="M0,175 C40,165 60,155 100,135 S150,110 180,95 S240,70 280,55 S340,35 400,25 L400,200 L0,200Z" fill={`url(#${gradId})`} />
            <path d="M0,175 C40,165 60,155 100,135 S150,110 180,95 S240,70 280,55 S340,35 400,25" fill="none" stroke="#ABABAB" strokeWidth="2.5" />
          </>
        )}
        {type === "line" && (
          <path d="M0,175 C50,160 80,145 130,125 S200,95 240,75 S310,45 400,25" fill="none" stroke="#C0C0C0" strokeWidth="2.5" />
        )}
        {type === "bar" && [20,70,120,170,220,270,320,370].map((x, i) => {
          const bh = [70,55,115,95,135,150,120,85][i]
          return <rect key={x} x={x} y={200 - bh} width={30} height={bh} fill="#D0D0D0" rx="3" />
        })}
      </svg>
      {(type === "pie" || type === "donut") && (
        <svg width="130" height="130" viewBox="0 0 130 130">
          <path d="M65,65 L65,8 A57,57 0 0,1 122,65 Z" fill="#C8C8C8" />
          <path d="M65,65 L122,65 A57,57 0 0,1 65,122 Z" fill="#D8D8D8" />
          <path d="M65,65 L65,122 A57,57 0 0,1 22,90 Z" fill="#BABABA" />
          <path d="M65,65 L22,90 A57,57 0 0,1 8,65 Z" fill="#E4E4E4" />
          <path d="M65,65 L8,65 A57,57 0 0,1 65,8 Z" fill="#AAAAAA" />
          {type === "donut" && <circle cx="65" cy="65" r="28" fill="white" />}
        </svg>
      )}
    </div>
  )
}

// ─── Product card with hover + add-to-cart flash ──────────────────────────────
export const ProdCard = ({
  onClick, onAdd,
}: { onClick?: () => void; onAdd?: () => void }) => {
  const [added, setAdded] = useState(false)
  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (added) return
    setAdded(true)
    onAdd?.()
    setTimeout(() => setAdded(false), 1500)
  }
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-[#E4E4E4] rounded-xl overflow-hidden transition-all duration-300 ${onClick ? "cursor-pointer hover:shadow-lg hover:-translate-y-1" : ""}`}
    >
      <Img w="100%" h={164} />
      <div className="p-3.5 space-y-2">
        <Tx w="45%" h={7} />
        <Tx w="88%" h={11} />
        <Stars n={4} />
        <div className="flex items-center justify-between pt-0.5">
          <Tx w="38%" h={13} />
          <div
            onClick={handleAdd}
            className={`h-7 px-3 rounded text-[9px] font-semibold flex items-center gap-1 cursor-pointer select-none transition-all duration-300 ${
              added ? "bg-[#1A1A1A] text-white scale-95" : "bg-[#2A2A2A] text-white hover:bg-[#444]"
            }`}
          >
            {added ? "✓ Added" : "+ Add"}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── KPI card ─────────────────────────────────────────────────────────────────
export const KpiCard = ({
  label, title, value, change, onClick,
}: { label?: string; title?: string; value?: string; change?: string; onClick?: () => void }) => (
  <div
    onClick={onClick}
    className={`bg-white border border-[#E4E4E4] rounded-xl p-5 transition-all duration-200 ${onClick ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : "hover:shadow-sm"}`}
  >
    <div className="flex items-start justify-between mb-4">
      <Ico size={38} className="rounded-xl" />
      {change && <Tag text={change} />}
    </div>
    {value ? (
      <div className="text-xl font-black text-[#2A2A2A] mb-0.5">{value}</div>
    ) : (
      <Hd size="md" w={80} className="mb-1.5" />
    )}
    <div className="text-[10px] text-[#AAAAAA] font-mono uppercase tracking-wide">{title ?? label ?? "Metric"}</div>
  </div>
)

// ─── Modal overlay ────────────────────────────────────────────────────────────
export const WireModal = ({
  open, onClose, title, children, w = 440,
}: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; w?: number }) => {
  if (!open) return null
  return (
    <>
      <style>{`
        @keyframes wFadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes wSlideUp { from { opacity:0; transform:translateY(16px) scale(0.97) } to { opacity:1; transform:translateY(0) scale(1) } }
      `}</style>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: "rgba(0,0,0,0.4)", animation: "wFadeIn 0.2s ease" }}
        onClick={onClose}
      >
        <div
          style={{ width: w, animation: "wSlideUp 0.25s cubic-bezier(0.4,0,0.2,1)" }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {title && (
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EBEBEB]">
              <span className="text-xs font-bold text-[#2A2A2A]">{title}</span>
              <div
                onClick={onClose}
                className="w-7 h-7 rounded-xl bg-[#F0F0F0] hover:bg-[#E0E0E0] flex items-center justify-center cursor-pointer transition-colors duration-150 text-[#888] text-sm select-none"
              >×</div>
            </div>
          )}
          <div className="p-5">{children}</div>
        </div>
      </div>
    </>
  )
}

// ─── Toast notification ───────────────────────────────────────────────────────
export const Toast = ({
  message, visible,
}: { message: string; visible: boolean }) => (
  <div
    className="fixed bottom-8 left-1/2 z-[60] pointer-events-none"
    style={{
      transform: `translateX(-50%) translateY(${visible ? 0 : 10}px)`,
      opacity: visible ? 1 : 0,
      transition: "opacity 0.25s ease, transform 0.25s ease",
    }}
  >
    <div className="bg-[#2A2A2A] text-white text-[11px] font-semibold px-5 py-2.5 rounded-xl shadow-2xl whitespace-nowrap">
      {message}
    </div>
  </div>
)

// ─── Drawer overlay (slides from right) ──────────────────────────────────────
export const WireDrawer = ({
  open, onClose, title, children, w = 380,
}: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; w?: number }) => (
  <>
    {/* Backdrop */}
    <div
      className="fixed inset-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: "rgba(0,0,0,0.3)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
      }}
      onClick={onClose}
    />
    {/* Panel */}
    <div
      className="fixed right-0 top-0 bottom-0 z-50 bg-white shadow-2xl flex flex-col"
      style={{
        width: w,
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {title && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EBEBEB] flex-shrink-0">
          <span className="text-xs font-bold text-[#2A2A2A]">{title}</span>
          <div
            onClick={onClose}
            className="w-7 h-7 rounded-xl bg-[#F0F0F0] hover:bg-[#E0E0E0] flex items-center justify-center cursor-pointer transition-colors duration-150 text-[#888] text-sm"
          >×</div>
        </div>
      )}
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </div>
  </>
)

// ─── Customer nav ─────────────────────────────────────────────────────────────
export const CustNav = ({
  onNavigate, cartCount = 0,
}: { onNavigate?: (page: string) => void; cartCount?: number }) => {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="h-14 bg-[#1A1A1A] flex items-center px-10 gap-6 flex-shrink-0 border-b border-[#2C2C2C]">
      {/* Logo */}
      <div
        onClick={() => onNavigate?.("landing")}
        className="flex items-center gap-2 flex-shrink-0 cursor-pointer"
      >
        <Pl w={28} h={28} dark />
        <Pl w={68} h={20} label="KINBO" dark />
      </div>

      {/* Nav links */}
      <div className="flex gap-0.5">
        {([["Home","landing"],["Shop","catalog"],["Orders","order-history"],["Profile","profile"]] as const).map(([label, page]) => (
          <div
            key={label}
            onClick={() => onNavigate?.(page)}
            className="h-8 px-3 rounded text-[10px] font-semibold text-[#777] hover:text-white hover:bg-[#333] cursor-pointer flex items-center transition-all duration-150 select-none"
          >{label}</div>
        ))}
      </div>
      <div className="flex-1" />

      {/* Search */}
      <div
        className="flex items-center transition-all duration-300 overflow-hidden"
        style={{ width: searchOpen ? 224 : 120 }}
      >
        <div
          onClick={() => setSearchOpen(true)}
          className="h-8 bg-[#2A2A2A] rounded flex items-center px-3 gap-2 cursor-text w-full transition-all duration-300"
          style={{ borderWidth: 1, borderStyle: "solid", borderColor: searchOpen ? "#555" : "#3A3A3A" }}
        >
          <div className="w-3 h-3 bg-[#555] rounded flex-shrink-0" />
          <span className="text-[10px] text-[#555] font-mono">{searchOpen ? "Search products…" : "⌕  Search"}</span>
          {searchOpen && (
            <div
              onClick={e => { e.stopPropagation(); setSearchOpen(false) }}
              className="ml-auto w-4 h-4 flex items-center justify-center text-[#666] hover:text-[#AAA] cursor-pointer text-xs"
            >×</div>
          )}
        </div>
      </div>

      {/* Cart */}
      <div
        onClick={() => onNavigate?.("cart")}
        className="relative w-8 h-8 bg-[#2A2A2A] border border-[#3A3A3A] rounded flex items-center justify-center cursor-pointer hover:bg-[#3A3A3A] transition-colors duration-150 select-none"
      >
        <Ico size={14} className="!bg-[#666] pointer-events-none" />
        {cartCount > 0 && (
          <div
            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-[#1A1A1A] text-[8px] font-bold flex items-center justify-center border border-[#1A1A1A]"
            style={{ transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1)", transform: "scale(1)" }}
          >
            {cartCount > 9 ? "9+" : cartCount}
          </div>
        )}
      </div>

      {/* Sign in */}
      <Pl w={80} h={32} label="Sign In" dark onClick={() => onNavigate?.("login")} />
    </div>
  )
}

// ─── Admin layout wrapper with collapsible sidebar ────────────────────────────
export const AdminFrame = ({
  children, active = "Dashboard", onNavigate,
}: { children: React.ReactNode; active?: string; onNavigate?: (page: string) => void }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const pages = ["Dashboard","Customers","Orders","Inventory","Products","Support","Analytics"]

  return (
    <div className="flex" style={{ minHeight: 700 }}>
      {/* Sidebar */}
      <div
        style={{
          width: collapsed ? 64 : 196,
          transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
          willChange: "width",
          flexShrink: 0,
        }}
        className="bg-[#F4F4F4] border-r border-[#E4E4E4] flex flex-col overflow-hidden"
      >
        {/* Logo */}
        <div className="h-14 bg-[#191919] flex items-center px-4 gap-2.5 flex-shrink-0">
          <Pl w={30} h={30} dark />
          <div
            style={{ opacity: collapsed ? 0 : 1, transition: "opacity 0.15s ease", overflow: "hidden", whiteSpace: "nowrap" }}
          >
            <Pl w={60} h={12} dark />
            <Pl w={88} h={9} dark className="mt-1.5" />
          </div>
        </div>

        {/* Nav items */}
        <div className="flex-1 p-2 space-y-0.5">
          {pages.map(item => (
            <div
              key={item}
              onClick={() => onNavigate?.(item.toLowerCase())}
              title={collapsed ? item : undefined}
              className={[
                "h-9 rounded-lg flex items-center gap-2.5 cursor-pointer select-none transition-all duration-150",
                collapsed ? "px-2.5 justify-center" : "px-3",
                item === active ? "bg-[#2A2A2A]" : "hover:bg-[#E8E8E8]",
              ].join(" ")}
            >
              <div className={`w-3.5 h-3.5 rounded flex-shrink-0 ${item === active ? "bg-[#888]" : "bg-[#C0C0C0]"}`} />
              <span
                style={{
                  opacity: collapsed ? 0 : 1,
                  maxWidth: collapsed ? 0 : 120,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  transition: "opacity 0.15s ease, max-width 0.3s ease",
                }}
                className={`text-[11px] font-medium ${item === active ? "text-white" : "text-[#777]"}`}
              >{item}</span>
              {item === active && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#555]" />
              )}
            </div>
          ))}
        </div>

        {/* Collapse toggle */}
        <div className="px-2 pb-2">
          <button
            onClick={() => setCollapsed(c => !c)}
            className="w-full h-8 rounded-lg bg-[#EBEBEB] hover:bg-[#E0E0E0] flex items-center justify-center cursor-pointer transition-colors duration-150 border-0 gap-1"
          >
            <span
              className="text-[10px] font-mono text-[#999]"
              style={{ display: "inline-block", transform: collapsed ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}
            >‹‹</span>
            {!collapsed && <span className="text-[9px] font-mono text-[#BBBBBB]">Collapse</span>}
          </button>
        </div>

        {/* User */}
        {!collapsed && (
          <div className="p-3 border-t border-[#E4E4E4]" style={{ opacity: collapsed ? 0 : 1, transition: "opacity 0.15s ease" }}>
            <div className="h-10 bg-[#EBEBEB] rounded-xl flex items-center px-3 gap-2">
              <Av size={26} initials="SC" />
              <div className="flex-1 space-y-1.5"><Tx w={64} /><Tx w={40} h={6} /></div>
              <Ico size={14} />
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <div className="h-14 bg-white border-b border-[#E8E8E8] flex items-center px-6 gap-4 flex-shrink-0">
          <Tx w={140} h={14} />
          <div className="flex-1" />
          <Inp
            ph="⌕  Search…" h={32} w={176}
            focused={searchFocused}
            onClick={() => setSearchFocused(f => !f)}
          />
          <Ico size={22} onClick={() => {}} className="cursor-pointer" />
          <Av size={28} />
        </div>
        <div className="flex-1 p-5 bg-[#F7F7F7] overflow-auto">{children}</div>
      </div>
    </div>
  )
}

// ─── Annotation helpers ───────────────────────────────────────────────────────
export const SectionLbl = ({
  text, note, className,
}: { text: string; note?: string; className?: string }) => (
  <div className={`flex items-center gap-3 mb-2 ${className ?? ""}`}>
    <span className="text-[8px] font-bold text-[#BBBBBB] uppercase tracking-[0.14em] whitespace-nowrap font-mono">{text}</span>
    <div className="flex-1 h-px bg-[#EBEBEB]" />
    {note && <span className="text-[8px] text-[#CCCCCC] font-mono italic whitespace-nowrap">{note}</span>}
  </div>
)

export const AnnPanel = ({
  items,
}: { items: { n: number; text: string }[] }) => (
  <div className="border-t-2 border-dashed border-[#E0E0E0] px-8 py-4 bg-[#FAFAFA]">
    <div className="text-[8px] font-bold text-[#CCCCCC] uppercase tracking-[0.14em] mb-3 font-mono">ANNOTATIONS</div>
    <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
      {items.map(item => (
        <div key={item.n} className="flex items-start gap-2">
          <div className="w-4 h-4 rounded-full bg-[#E8E8E8] border border-[#D4D4D4] flex items-center justify-center text-[8px] font-bold text-[#999] flex-shrink-0 mt-0.5 font-mono">{item.n}</div>
          <span className="text-[9px] text-[#AAAAAA] leading-relaxed font-mono">{item.text}</span>
        </div>
      ))}
    </div>
  </div>
)
