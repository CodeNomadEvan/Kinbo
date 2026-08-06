import { useState, useEffect } from "react"
import {
  Pl, Img, Tx, TxB, Hd, Btn, Inp, Sel, Chk, Hr, Tag, Stars, Av, Ico, Steps,
  ProgBar, Chart, ProdCard, CustNav, WireModal, Toast, SectionLbl, AnnPanel,
} from "./WirePrim"
import type { WireCompProps } from "./WireframeViewer"

// ─── Shared transition helper ─────────────────────────────────────────────────
const Fade = ({
  children, show, dir = 0,
}: { children: React.ReactNode; show: boolean; dir?: number }) => (
  <div style={{
    opacity: show ? 1 : 0,
    transform: show ? "translateX(0)" : `translateX(${dir * 16}px)`,
    transition: "opacity 0.25s ease, transform 0.25s ease",
    pointerEvents: show ? "auto" : "none",
  }}>
    {children}
  </div>
)

// ─── Landing Page ─────────────────────────────────────────────────────────────
export const WireLanding = ({ onNavigate, cartCount = 0, onAddToCart }: WireCompProps) => {
  const [toast, setToast] = useState(false)
  const [cd, setCd] = useState({ h: 2, m: 34, s: 17 })

  useEffect(() => {
    const t = setInterval(() => setCd(prev => {
      let { h, m, s } = prev
      if (--s < 0) { s = 59; if (--m < 0) { m = 59; h = Math.max(0, h - 1) } }
      return { h, m, s }
    }), 1000)
    return () => clearInterval(t)
  }, [])

  const handleAdd = () => {
    onAddToCart?.()
    setToast(true)
    setTimeout(() => setToast(false), 2000)
  }

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div className="bg-white">
      <Toast message="✓ Added to cart" visible={toast} />
      <SectionLbl text="01 — Navigation" note="Sticky · search expands on click · cart shows live count" className="px-8 pt-4" />
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />

      {/* Hero */}
      <SectionLbl text="02 — Hero" className="px-8 pt-4" />
      <div className="bg-[#181818] py-16 px-10">
        <div className="max-w-6xl mx-auto flex items-center gap-16">
          <div className="flex-1 space-y-5">
            <Pl w={200} h={28} label="⚡ Flash Sale — Up to 40% off today" dark />
            <div className="space-y-2.5"><Hd size="xl" w="88%" dark /><Hd size="xl" w="76%" dark /><Hd size="xl" w="62%" dark /></div>
            <TxB lines={2} />
            <div className="flex gap-3">
              <Btn label="Shop Now →" v="solid" size="lg" onClick={() => onNavigate?.("catalog")} />
              <Btn label="▶  Watch Demo" v="outline" size="lg" />
            </div>
            <div className="flex gap-10 pt-2">
              {["50K+ Products","2M+ Customers","98% Satisfaction","$500M Revenue"].map(s => (
                <div key={s} className="space-y-1.5"><Hd size="md" w={68} dark /><Tx w={72} h={7} /></div>
              ))}
            </div>
          </div>
          <div className="w-[280px] flex-shrink-0 grid grid-cols-2 gap-3">
            <div className="col-span-2"><Img w="100%" h={176} /></div>
            <Img w="100%" h={108} /><Img w="100%" h={108} />
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-y border-[#EBEBEB] bg-[#FAFAFA] py-5 px-10">
        <div className="max-w-6xl mx-auto flex justify-between">
          {["Free Shipping","2-Year Warranty","30-Day Returns","24/7 Support"].map(f => (
            <div key={f} className="flex items-center gap-3">
              <Ico size={40} className="rounded-xl" />
              <div className="space-y-1.5"><Tx w={100} h={10} /><Tx w={80} h={7} /></div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <SectionLbl text="03 — Categories" className="px-8 pt-5" />
      <div className="py-10 px-10 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div className="space-y-2"><Tx w={56} h={7} /><Hd size="lg" w={240} /></div>
          <Btn label="View all →" v="ghost" size="sm" onClick={() => onNavigate?.("catalog")} />
        </div>
        <div className="grid grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              onClick={() => onNavigate?.("catalog")}
              className="rounded-xl overflow-hidden border border-[#E4E4E4] cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <Img w="100%" h={120} />
              <div className="p-2.5 space-y-1.5"><Tx w="72%" h={9} /><Tx w="52%" h={7} /></div>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale */}
      <SectionLbl text="04 — Flash Sale" className="px-8" />
      <div className="py-10 px-10 bg-[#F7F7F7]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-2"><Tx w={56} h={7} /><Hd size="lg" w={160} /></div>
            <div className="flex items-center gap-2.5">
              <Tx w={60} h={7} />
              {(["h","m","s"] as const).map((unit, i) => (
                <div key={unit} className="flex items-center gap-1.5">
                  <div className="w-12 h-11 bg-[#2A2A2A] rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-black font-mono">{pad(cd[unit])}</span>
                  </div>
                  {i < 2 && <span className="text-[#CCCCCC] text-lg font-bold">:</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="relative">
                <div className="absolute top-3 left-3 z-10"><Tag text="−15%" v="dark" /></div>
                <ProdCard onClick={() => onNavigate?.("product-detail")} onAdd={handleAdd} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending */}
      <SectionLbl text="05 — Trending Products" className="px-8 pt-5" />
      <div className="py-10 px-10 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div className="space-y-2"><Tx w={80} h={7} /><Hd size="lg" w={260} /></div>
          <Btn label="See all →" v="ghost" size="sm" onClick={() => onNavigate?.("catalog")} />
        </div>
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProdCard key={i} onClick={() => onNavigate?.("product-detail")} onAdd={handleAdd} />
          ))}
        </div>
      </div>

      {/* Best sellers */}
      <div className="py-10 px-10 bg-[#F7F7F7]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div className="space-y-2"><Tx w={72} h={7} /><Hd size="lg" w={200} /></div>
            <Btn label="View all →" v="ghost" size="sm" onClick={() => onNavigate?.("catalog")} />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProdCard key={i} onClick={() => onNavigate?.("product-detail")} onAdd={handleAdd} />
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="py-10 px-10 max-w-6xl mx-auto">
        <div className="text-center mb-8 space-y-2">
          <Tx w={120} h={7} className="mx-auto" /><Hd size="lg" w={320} className="mx-auto" />
          <div className="flex items-center justify-center gap-2 pt-1"><Stars n={5} /><Tx w={140} h={7} /></div>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-5 space-y-3">
              <Stars n={5} /><TxB lines={3} /><Hr />
              <div className="flex items-center gap-3"><Av size={36} /><div className="space-y-1.5"><Tx w={80} h={9} /><Tx w={56} h={7} /></div></div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="py-12 px-10 border-y border-[#EBEBEB]">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <Ico size={52} className="mx-auto rounded-2xl" />
          <Hd size="lg" w={280} className="mx-auto" /><TxB lines={2} />
          <div className="flex gap-3 pt-2">
            <Inp ph="Enter your email address" w="100%" className="flex-1" />
            <Btn label="Subscribe →" v="dark" size="lg" />
          </div>
          <Tx w={240} h={7} className="mx-auto" />
        </div>
      </div>

      {/* Footer */}
      <div className="py-12 px-10 bg-[#F4F4F4]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-4 gap-8 mb-10">
            <div className="col-span-1 space-y-3">
              <Pl w={100} h={28} label="LOGO" /><TxB lines={3} short />
              <div className="flex gap-2">{[1,2,3,4].map(i => <Ico key={i} size={28} className="rounded-lg" />)}</div>
            </div>
            {["Shop","Company","Support"].map(col => (
              <div key={col} className="space-y-3">
                <Tx w={60} h={10} />
                {[60,72,80,68,55].map((w, i) => <Tx key={i} w={`${w}%`} h={7} />)}
              </div>
            ))}
          </div>
          <Hr />
          <div className="flex justify-between pt-5"><Tx w={200} h={7} /><div className="flex gap-6">{[1,2,3].map(i => <Tx key={i} w={80} h={7} />)}</div></div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Countdown timer — live setInterval, resets at 00:00" },
        { n: 2, text: "Product cards — hover lifts card, click → Product Details" },
        { n: 3, text: "'Shop Now' CTA → navigates to Product Catalog" },
        { n: 4, text: "Category cards — hover + click → filtered catalog" },
        { n: 5, text: "Add to Cart — toast confirmation, updates cart badge in nav" },
      ]} />
    </div>
  )
}

// ─── Login ────────────────────────────────────────────────────────────────────
export const WireLogin = ({ onNavigate }: WireCompProps) => {
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const [showPw, setShowPw] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)

  const handleSignIn = () => {
    setLoading(true)
    setTimeout(() => { setLoading(false); onNavigate?.("catalog") }, 1200)
  }

  return (
    <div className="bg-white min-h-screen flex">
      <div className="w-[480px] flex-shrink-0 bg-[#181818] flex flex-col p-12 justify-between">
        <div className="flex items-center gap-2.5">
          <Pl w={32} h={32} dark /><Pl w={72} h={22} label="KINBO" dark />
        </div>
        <div className="flex-1 flex flex-col justify-center space-y-5">
          <Hd size="xl" w="90%" dark /><Hd size="xl" w="78%" dark /><Hd size="lg" w="64%" dark />
          <TxB lines={2} />
          <div className="space-y-3 pt-2">
            {["50,000+ premium products","Free returns within 30 days","24/7 customer support","Exclusive member deals"].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#3A3A3A] border border-[#555] flex items-center justify-center flex-shrink-0"><Ico size={8} /></div>
                <Tx w="75%" h={8} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex -space-x-2 pt-4">
          {[1,2,3,4,5].map(i => <div key={i} className="w-9 h-9 rounded-full bg-[#3C3C3C] border-2 border-[#181818]" />)}
          <div className="w-9 h-9 rounded-full bg-[#2A2A2A] border-2 border-[#181818] flex items-center justify-center text-[8px] text-[#666] font-mono">2M+</div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-full max-w-[360px] space-y-5">
          {!forgotMode ? (
            <>
              <Hd size="lg" w={200} /><Tx w={220} h={8} />
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Btn label="G  Google" v="ghost" className="w-full h-11" />
                <Btn label="⌬  GitHub" v="ghost" className="w-full h-11" />
              </div>
              <div className="flex items-center gap-3"><Hr className="flex-1" /><Tx w={120} h={7} /><Hr className="flex-1" /></div>
              <div className="space-y-3">
                <div>
                  <Tx w={88} h={8} className="mb-1.5" />
                  <Inp ph="sarah@example.com" w="100%" focused={focused === "email"} onClick={() => setFocused("email")} />
                </div>
                <div>
                  <div className="flex justify-between mb-1.5"><Tx w={64} h={8} />
                    <span
                      onClick={() => setForgotMode(true)}
                      className="text-[10px] text-[#888] font-mono cursor-pointer hover:text-[#555] transition-colors duration-150"
                    >Forgot password?</span>
                  </div>
                  <div className="relative">
                    <Inp ph={showPw ? "your-password" : "••••••••"} w="100%" focused={focused === "pw"} onClick={() => setFocused("pw")} />
                    <div
                      onClick={() => setShowPw(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#BBBBBB] hover:text-[#888] transition-colors duration-150 text-xs select-none"
                    >{showPw ? "Hide" : "Show"}</div>
                  </div>
                </div>
                <Chk label="Remember me for 30 days" checked />
                <Btn
                  label={loading ? "Signing in…" : "Sign In →"}
                  v="dark" size="lg" w="100%"
                  onClick={handleSignIn}
                />
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Tx w={140} h={7} />
                <span
                  onClick={() => onNavigate?.("register")}
                  className="text-[10px] font-bold text-[#555] cursor-pointer hover:text-[#2A2A2A] transition-colors duration-150 font-mono"
                >Create account →</span>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              <Hd size="lg" w={240} /><Tx w={260} h={8} />
              <div>
                <Tx w={88} h={8} className="mb-1.5" />
                <Inp ph="your@email.com" w="100%" focused />
              </div>
              <Btn label="Send Reset Link →" v="dark" size="lg" w="100%" />
              <span
                onClick={() => setForgotMode(false)}
                className="text-[10px] text-[#888] font-mono cursor-pointer hover:text-[#555] block text-center transition-colors duration-150"
              >← Back to Sign In</span>
            </div>
          )}
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Fields — focus ring on click; blur clears focus" },
        { n: 2, text: "Show/Hide password — toggles placeholder text" },
        { n: 3, text: "Sign In → loading state 1.2s → navigates to Catalog" },
        { n: 4, text: "Forgot password → inline mode switch (no navigation)" },
        { n: 5, text: "Create account link → navigates to Register" },
      ]} />
    </div>
  )
}

// ─── Register ─────────────────────────────────────────────────────────────────
export const WireRegister = ({ onNavigate }: WireCompProps) => {
  const [loading, setLoading] = useState(false)
  const [strength, setStrength] = useState(0)
  const [focused, setFocused] = useState<string | null>(null)

  const handleCreate = () => {
    setLoading(true)
    setTimeout(() => { setLoading(false); onNavigate?.("catalog") }, 1400)
  }

  return (
    <div className="bg-white min-h-screen flex">
      <div className="w-[480px] flex-shrink-0 bg-[#181818] flex flex-col p-12 justify-between">
        <div className="flex items-center gap-2.5"><Pl w={32} h={32} dark /><Pl w={72} h={22} label="KINBO" dark /></div>
        <div className="flex-1 flex flex-col justify-center space-y-4">
          <Hd size="xl" dark w="88%" /><Hd size="lg" dark w="70%" /><TxB lines={2} />
          <Pl w="100%" h={220} label="Brand illustration" dark />
        </div>
        <div className="flex -space-x-2">{[1,2,3].map(i => <Av key={i} size={36} />)}</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-full max-w-[380px] space-y-4">
          <Hd size="lg" w={220} /><Tx w={200} h={7} />
          <div className="grid grid-cols-2 gap-3">
            <Btn label="G  Google" v="ghost" className="w-full h-10" />
            <Btn label="⌬  GitHub" v="ghost" className="w-full h-10" />
          </div>
          <div className="flex items-center gap-3"><Hr className="flex-1" /><Tx w={110} h={7} /><Hr className="flex-1" /></div>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><Tx w={64} h={7} className="mb-1.5" /><Inp ph="First name" w="100%" focused={focused==="fn"} onClick={() => setFocused("fn")} /></div>
              <div><Tx w={64} h={7} className="mb-1.5" /><Inp ph="Last name" w="100%" focused={focused==="ln"} onClick={() => setFocused("ln")} /></div>
            </div>
            <div><Tx w={88} h={7} className="mb-1.5" /><Inp ph="you@example.com" w="100%" focused={focused==="em"} onClick={() => setFocused("em")} /></div>
            <div>
              <Tx w={64} h={7} className="mb-1.5" />
              <Inp ph="Create a strong password" w="100%" focused={focused==="pw"} onClick={() => setFocused("pw")} icon />
              {/* Password strength meter */}
              <div className="mt-2 space-y-1.5">
                <div className="flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div
                      key={i}
                      className="flex-1 h-1 rounded-full transition-all duration-300 cursor-pointer"
                      style={{ backgroundColor: i <= strength ? "#2A2A2A" : "#E8E8E8" }}
                      onClick={() => setStrength(s => s === i ? i - 1 : i)}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  {["8+ characters","Uppercase letter","Number","Special char"].map((c, i) => (
                    <div key={c} className="flex items-center gap-1.5">
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-colors duration-200 ${i < strength ? "bg-[#2A2A2A]" : "bg-[#D4D4D4]"}`} />
                      <Tx w={80} h={6} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div><Tx w={96} h={7} className="mb-1.5" /><Inp ph="Confirm password" w="100%" focused={focused==="cpw"} onClick={() => setFocused("cpw")} icon /></div>
            <Chk label="I agree to Terms of Service and Privacy Policy" checked />
            <Btn label={loading ? "Creating account…" : "Create Account →"} v="dark" size="lg" w="100%" onClick={handleCreate} />
          </div>
          <div className="flex items-center justify-center gap-1.5 pt-1">
            <Tx w={130} h={7} />
            <span onClick={() => onNavigate?.("login")} className="text-[10px] font-bold text-[#555] cursor-pointer hover:text-[#2A2A2A] transition-colors duration-150 font-mono">Sign in →</span>
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Strength bar — click segments to demo states" },
        { n: 2, text: "Fields — focus ring on click" },
        { n: 3, text: "Create Account → loading 1.4s → navigates to Catalog" },
        { n: 4, text: "Sign in link → navigates to Login" },
      ]} />
    </div>
  )
}

// ─── Product Catalog ──────────────────────────────────────────────────────────
export const WireCatalog = ({ onNavigate, cartCount = 0, onAddToCart }: WireCompProps) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [activeCategory, setActiveCategory] = useState("All (10)")
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState(false)

  const handleAdd = () => {
    onAddToCart?.()
    setToast(true)
    setTimeout(() => setToast(false), 2000)
  }

  const categories = ["All (10)","Audio (2)","Phones (2)","Laptops (2)","Tablets (1)","Wearables (1)","Gaming (1)","E-readers (1)"]

  return (
    <div className="bg-white">
      <Toast message="✓ Added to cart" visible={toast} />
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />

      <div className="border-b border-[#EBEBEB] px-8 py-5">
        <div className="max-w-6xl mx-auto">
          <Hd size="md" w={260} className="mb-4" />
          <div className="flex gap-3">
            <Inp ph="⌕  Search products, brands…" w={360} icon />
            <div className="flex gap-2 ml-auto">
              <Btn label="≡ Filters" v="ghost" />
              <Sel ph="Sort: Featured" w={168} />
              <div className="flex border border-[#D4D4D4] rounded overflow-hidden">
                {(["▦","≡"] as const).map(icon => (
                  <div
                    key={icon}
                    onClick={() => setViewMode(icon === "▦" ? "grid" : "list")}
                    className={`w-9 h-9 flex items-center justify-center cursor-pointer transition-colors duration-150 text-xs font-bold select-none ${
                      (icon === "▦" && viewMode === "grid") || (icon === "≡" && viewMode === "list")
                        ? "bg-[#2A2A2A] text-white"
                        : "bg-white text-[#999] hover:bg-[#F4F4F4]"
                    }`}
                  >{icon}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            {["Audio ×","Apple ×"].map(t => <Tag key={t} text={t} v="outline" />)}
            <Btn label="Clear all" v="ghost" size="sm" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="w-[200px] flex-shrink-0">
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4 space-y-5">
            <div>
              <Tx w={70} h={9} className="mb-2" />
              <div className="space-y-0.5">
                {categories.map(item => (
                  <div
                    key={item}
                    onClick={() => setActiveCategory(item)}
                    className={`flex items-center justify-between h-7 px-2.5 rounded-lg text-[10px] font-medium cursor-pointer transition-all duration-150 select-none ${
                      item === activeCategory
                        ? "bg-[#2A2A2A] text-white"
                        : "text-[#777] hover:bg-[#EBEBEB]"
                    }`}
                  >
                    <span>{item.split(" ")[0]}</span>
                    {item === activeCategory && <div className="w-1.5 h-1.5 rounded-full bg-[#888]" />}
                  </div>
                ))}
              </div>
            </div>
            <Hr />
            <div>
              <Tx w={80} h={9} className="mb-3" />
              <div className="px-1 space-y-2">
                <Pl w="100%" h={4} label="" className="!border-0 !bg-[#D4D4D4]" />
                <div className="flex justify-between"><Tag text="$0" /><Tag text="$1,600" /></div>
              </div>
            </div>
            <Hr />
            <div>
              <Tx w={56} h={9} className="mb-3" />
              {["Apple","Sony","Samsung","Dell","Nintendo","Amazon"].map(b => (
                <div key={b} className="flex items-center gap-2 mb-2">
                  <Chk /><Tx w={56} h={7} />
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          <Tx w={140} h={7} className="mb-4" />
          <div className={`grid gap-4 mb-6 ${viewMode === "grid" ? "grid-cols-4" : "grid-cols-1"}`}>
            {Array.from({ length: 8 }).map((_, i) =>
              viewMode === "grid" ? (
                <ProdCard key={i} onClick={() => onNavigate?.("product-detail")} onAdd={handleAdd} />
              ) : (
                <div
                  key={i}
                  onClick={() => onNavigate?.("product-detail")}
                  className="flex gap-4 border border-[#E4E4E4] rounded-xl p-3 cursor-pointer hover:shadow-md transition-all duration-200"
                >
                  <Img w={80} h={80} className="rounded-xl flex-shrink-0" />
                  <div className="flex-1 space-y-2 py-1">
                    <Tx w="40%" h={7} /><Tx w="80%" h={11} /><Stars n={4} />
                  </div>
                  <div className="flex flex-col items-end justify-between py-1">
                    <Tx w={52} h={13} />
                    <Btn label="+ Add" v="dark" size="sm" onClick={e => { (e as React.MouseEvent).stopPropagation(); handleAdd() }} />
                  </div>
                </div>
              )
            )}
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <Pl w={36} h={36} label="←" onClick={() => setPage(p => Math.max(1, p - 1))} className="cursor-pointer" />
            {[1,2,3].map(n => (
              <div
                key={n}
                onClick={() => setPage(n)}
                className={`w-9 h-9 rounded flex items-center justify-center text-[10px] font-bold cursor-pointer select-none transition-all duration-150 ${
                  page === n ? "bg-[#2A2A2A] text-white border border-[#2A2A2A]" : "bg-[#F0F0F0] text-[#888] border border-[#E0E0E0] hover:bg-[#E4E4E4]"
                }`}
              >{n}</div>
            ))}
            <Pl w={36} h={36} label="→" onClick={() => setPage(p => Math.min(3, p + 1))} className="cursor-pointer" />
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Category filter — click to activate; visual active state" },
        { n: 2, text: "Grid/List toggle — switches layout instantly" },
        { n: 3, text: "Product card — hover lift; click → Product Details" },
        { n: 4, text: "Pagination — click to change page; active page has dark fill" },
        { n: 5, text: "Add to cart — toast notification + nav badge updates" },
      ]} />
    </div>
  )
}

// ─── Product Details ──────────────────────────────────────────────────────────
export const WireProductDetails = ({ onNavigate, cartCount = 0, onAddToCart }: WireCompProps) => {
  const [activeThumb, setActiveThumb] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState(0)
  const [added, setAdded] = useState(false)
  const [toast, setToast] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    onAddToCart?.()
    setToast(true)
    setTimeout(() => { setAdded(false); setToast(false) }, 2000)
  }

  return (
    <div className="bg-white">
      <Toast message="✓ Added to cart" visible={toast} />
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />

      <div className="max-w-6xl mx-auto px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-4">
          {["Home","Shop","Audio","AirPods Pro Max"].map((crumb, i, arr) => (
            <span key={crumb} className="flex items-center gap-2">
              <span
                onClick={() => i < arr.length - 1 && onNavigate?.(i === 0 ? "landing" : "catalog")}
                className={`text-[10px] font-mono ${i < arr.length - 1 ? "text-[#AAAAAA] cursor-pointer hover:text-[#555] transition-colors duration-150" : "text-[#2A2A2A] font-bold"}`}
              >{crumb}</span>
              {i < arr.length - 1 && <Tx w={6} h={6} className="bg-[#D8D8D8]" />}
            </span>
          ))}
        </div>
        <Btn label="← Back to catalog" v="ghost" size="sm" onClick={() => onNavigate?.("catalog")} />

        <div className="grid grid-cols-2 gap-12 mt-6">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative">
              <Img w="100%" h={440} className="rounded-2xl" />
              <Pl w={40} h={40} label="♡" className="absolute top-4 right-4 !rounded-xl cursor-pointer" />
              <Tag text="Save $100" v="dark" className="absolute bottom-4 left-4" />
              {activeThumb > 0 && (
                <div className="absolute inset-0 bg-[#F8F8F8] rounded-2xl flex items-center justify-center border border-[#E0E0E0]">
                  <span className="text-[11px] font-mono text-[#AAAAAA]">View {activeThumb + 1}</span>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {[0,1,2,3].map(i => (
                <Img
                  key={i} w={80} h={80}
                  onClick={() => setActiveThumb(i)}
                  active={activeThumb === i}
                  className="rounded-xl cursor-pointer"
                />
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2"><Tag text="Apple" v="dark" /><Tag text="Audio" /></div>
            <Hd size="lg" w="92%" />
            <div className="flex items-center gap-3"><Stars n={5} /><Tx w={32} h={9} /><Tx w={100} h={7} /></div>
            <div className="flex items-center gap-3">
              <Hd size="xl" w={100} /><Hd size="md" w={72} className="opacity-40" />
              <Tag text="−15% OFF" v="dark" />
            </div>
            <Hr />

            {/* Colors */}
            <div>
              <div className="flex justify-between mb-2.5"><Tx w={48} h={9} /><Tx w={88} h={8} /></div>
              <div className="flex gap-2">
                {[0,1,2,3,4].map(i => (
                  <div
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full cursor-pointer transition-all duration-200 ${
                      i === selectedColor ? "ring-2 ring-[#2A2A2A] ring-offset-2 scale-110" : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: ["#D0D0D0","#A8A8A8","#888888","#CCCCCC","#E8E8E8"][i] }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <Tx w={64} h={9} className="mb-2.5" />
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#D4D4D4] rounded-xl overflow-hidden">
                  {[["−", () => setQty(q => Math.max(1, q - 1))], [String(qty), null], ["+", () => setQty(q => Math.min(10, q + 1))]].map(([lbl, fn], i) => (
                    <div
                      key={i}
                      onClick={() => (fn as (() => void) | null)?.()}
                      className={`w-9 h-9 flex items-center justify-center text-xs font-bold select-none transition-colors duration-150 ${fn ? "cursor-pointer hover:bg-[#F4F4F4] text-[#555]" : "bg-[#F8F8F8] text-[#2A2A2A]"}`}
                    >{lbl as string}</div>
                  ))}
                </div>
                <Tx w={96} h={7} />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">{["wireless","noise-cancelling","premium"].map(t => <Tag key={t} text={t} />)}</div>

            {/* CTAs */}
            <div className="flex gap-3">
              <Btn
                label={added ? "✓ Added to Cart" : "Add to Cart"}
                v="dark" size="lg"
                className="flex-1"
                onClick={handleAdd}
              />
              <Btn label="Buy Now" v="ghost" size="lg" w={120} onClick={() => onNavigate?.("checkout")} />
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3">
              {["Free Shipping","2-Yr Warranty","30-Day Returns"].map(t => (
                <div key={t} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3 text-center space-y-1.5">
                  <Ico size={16} className="mx-auto" /><Tx w="70%" h={7} className="mx-auto" /><Tx w="55%" h={6} className="mx-auto" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10">
          <div className="flex border-b border-[#EBEBEB] mb-6">
            {["Description","Specifications","Reviews (2,847)"].map((tab, i) => (
              <div
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-3 text-xs font-semibold cursor-pointer select-none transition-all duration-150 -mb-px ${
                  i === activeTab ? "border-b-2 border-[#2A2A2A] text-[#2A2A2A]" : "text-[#AAAAAA] hover:text-[#888]"
                }`}
              >{tab}</div>
            ))}
          </div>
          <div className="max-w-2xl space-y-3">
            {activeTab === 0 && <><TxB lines={4} /><TxB lines={3} short /></>}
            {activeTab === 1 && (
              <div className="grid grid-cols-2 gap-x-12 gap-y-3">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="flex justify-between border-b border-[#F0F0F0] pb-2">
                    <Tx w="42%" h={7} /><Tx w="38%" h={7} />
                  </div>
                ))}
              </div>
            )}
            {activeTab === 2 && (
              <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="border border-[#EBEBEB] rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-3"><Av size={32} /><div><Tx w={80} h={8} /><Stars n={5} /></div></div>
                    <TxB lines={2} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        <div className="mt-10">
          <Hd size="md" w={220} className="mb-5" />
          <div className="grid grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <ProdCard key={i} onClick={() => onNavigate?.("product-detail")} onAdd={handleAdd} />
            ))}
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Thumbnails — click to swap main image; active has dark ring" },
        { n: 2, text: "Color swatches — click to select; active has ring + scale" },
        { n: 3, text: "Qty +/− — capped 1–10; live counter" },
        { n: 4, text: "Add to Cart — flashes '✓ Added' for 2s + toast notification" },
        { n: 5, text: "Buy Now → navigates directly to Checkout" },
        { n: 6, text: "Tabs — Description / Specs / Reviews each shows unique content" },
      ]} />
    </div>
  )
}

// ─── Shopping Cart ────────────────────────────────────────────────────────────
export const WireCart = ({ onNavigate, cartCount = 0, onAddToCart }: WireCompProps) => {
  const [qtys, setQtys]       = useState([1, 1, 2])
  const [removed, setRemoved] = useState<number[]>([])
  const [coupon, setCoupon]   = useState(false)
  const items = ["AirPods Pro Max","MacBook Air M3","Nintendo Switch OLED"]
  const prices = [549, 1299, 698]

  const subtotal = items.reduce((sum, _, i) => removed.includes(i) ? sum : sum + prices[i] * qtys[i], 0)
  const discount = coupon ? Math.round(subtotal * 0.2) : 0
  const total = subtotal - discount

  return (
    <div className="bg-white">
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />
      <div className="max-w-6xl mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Hd size="lg" w={240} />
          <Tx w={80} h={8} />
        </div>

        <div className="grid grid-cols-[1fr_340px] gap-6">
          {/* Items */}
          <div>
            <div className="border border-[#E8E8E8] rounded-xl overflow-hidden">
              <div className="grid grid-cols-[1fr_120px_100px_48px] gap-4 px-5 py-3 bg-[#F8F8F8] border-b border-[#EBEBEB]">
                {["Product","Quantity","Price",""].map(h => <Tx key={h} w={h ? h.length * 6 : 16} h={8} />)}
              </div>
              {items.map((name, i) => removed.includes(i) ? null : (
                <div
                  key={i}
                  className={`grid grid-cols-[1fr_120px_100px_48px] gap-4 items-center px-5 py-4 transition-all duration-300 ${i < items.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}
                  style={{ opacity: removed.includes(i) ? 0 : 1 }}
                >
                  <div className="flex items-center gap-4">
                    <Img w={64} h={64} className="rounded-xl flex-shrink-0" />
                    <div className="space-y-2"><Tx w={80} h={7} /><Tx w={120} h={10} /><Tx w={64} h={7} /></div>
                  </div>
                  {/* Qty */}
                  <div className="flex items-center justify-center border border-[#D4D4D4] rounded-xl overflow-hidden w-[84px]">
                    {[["−",() => setQtys(q => q.map((v,j) => j===i ? Math.max(1,v-1) : v))],[String(qtys[i]),null],["+",() => setQtys(q => q.map((v,j) => j===i ? Math.min(10,v+1) : v))]].map(([lbl,fn],k) => (
                      <div key={k} onClick={() => (fn as (() => void) | null)?.()}
                        className={`w-7 h-7 flex items-center justify-center text-xs font-bold select-none transition-colors duration-150 ${fn ? "cursor-pointer hover:bg-[#F4F4F4]" : "bg-[#F8F8F8]"}`}
                      >{lbl as string}</div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-[#2A2A2A] text-center">${(prices[i] * qtys[i]).toLocaleString()}</div>
                  <div
                    onClick={() => setRemoved(r => [...r, i])}
                    className="w-7 h-7 rounded-xl bg-[#F4F4F4] hover:bg-[#EBEBEB] flex items-center justify-center cursor-pointer transition-colors duration-150 text-[#AAA] text-sm mx-auto select-none"
                  >×</div>
                </div>
              ))}
              {removed.length === items.length && (
                <div className="px-5 py-12 text-center">
                  <Tx w={200} h={11} className="mx-auto mb-4" />
                  <Btn label="← Continue Shopping" v="ghost" onClick={() => { setRemoved([]); onNavigate?.("catalog") }} />
                </div>
              )}
            </div>
            <Btn label="← Continue Shopping" v="ghost" size="sm" className="mt-4" onClick={() => onNavigate?.("catalog")} />
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="border border-[#E8E8E8] rounded-xl p-5 space-y-4">
              <Tx w={120} h={11} />
              {/* Coupon */}
              <div>
                <Tx w={80} h={8} className="mb-2" />
                <div className="flex gap-2">
                  <Inp ph={coupon ? "KINBO20 applied ✓" : "KINBO20"} className="flex-1" />
                  <Btn label={coupon ? "Remove" : "Apply"} v={coupon ? "outline" : "ghost"} onClick={() => setCoupon(c => !c)} />
                </div>
                {coupon && (
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#2A2A2A]" />
                    <span className="text-[10px] text-[#2A2A2A] font-mono font-semibold">20% discount applied</span>
                  </div>
                )}
              </div>
              <Hr />
              {[["Subtotal", `$${subtotal.toLocaleString()}`], coupon ? ["Discount (20%)", `-$${discount.toLocaleString()}`] : null, ["Shipping","Free"]].filter(Boolean).map(([k,v]) => (
                <div key={k as string} className="flex justify-between">
                  <Tx w={80} h={7} /><span className="text-[10px] font-mono text-[#555]">{v as string}</span>
                </div>
              ))}
              <Hr />
              <div className="flex justify-between items-center">
                <Tx w={48} h={12} /><span className="text-sm font-black text-[#2A2A2A]">${total.toLocaleString()}</span>
              </div>
              <Btn label="Proceed to Checkout →" v="dark" size="lg" w="100%" onClick={() => onNavigate?.("checkout")} />
              <div className="flex justify-center gap-3">
                {["visa","mc","amex","paypal"].map(p => <Pl key={p} w={48} h={24} label={p} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Qty +/− — live price update per row and in summary" },
        { n: 2, text: "Remove × — item fades out and disappears" },
        { n: 3, text: "Coupon KINBO20 — apply/remove toggles 20% discount row" },
        { n: 4, text: "Proceed → navigates to Checkout" },
        { n: 5, text: "Empty state — shown when all items removed" },
      ]} />
    </div>
  )
}

// ─── Checkout ─────────────────────────────────────────────────────────────────
export const WireCheckout = ({ onNavigate, cartCount = 0 }: WireCompProps) => {
  const [step, setStep]             = useState(0)
  const [animating, setAnimating]   = useState(false)
  const [animDir, setAnimDir]       = useState(1)
  const [success, setSuccess]       = useState(false)

  const advance = () => {
    if (step >= 3) { setSuccess(true); return }
    setAnimDir(1); setAnimating(true)
    setTimeout(() => { setStep(s => s + 1); setAnimating(false) }, 250)
  }
  const back = () => {
    if (step === 0) return
    setAnimDir(-1); setAnimating(true)
    setTimeout(() => { setStep(s => s - 1); setAnimating(false) }, 250)
  }

  const stepContent = [
    // Step 1 — Shipping
    <div key="ship" className="space-y-4">
      <div className="flex items-center gap-2 mb-2"><Ico size={20} /><Tx w={160} h={12} /></div>
      <div className="grid grid-cols-2 gap-4">
        {["First Name","Last Name"].map(f => <div key={f}><Tx w={72} h={7} className="mb-1.5" /><Inp ph={f} w="100%" /></div>)}
        <div className="col-span-2"><Tx w={96} h={7} className="mb-1.5" /><Inp ph="sarah@example.com" w="100%" /></div>
        <div className="col-span-2"><Tx w={96} h={7} className="mb-1.5" /><Inp ph="123 Market Street" w="100%" /></div>
        {["City","State","ZIP","Country"].map(f => <div key={f}><Tx w={40} h={7} className="mb-1.5" />{f === "State" || f === "Country" ? <Sel ph={f} w="100%" /> : <Inp ph={f} w="100%" />}</div>)}
      </div>
      <Chk label="Save this address for future orders" checked />
    </div>,
    // Step 2 — Billing
    <div key="bill" className="space-y-4">
      <Chk label="Same as shipping address" checked />
      <Hr />
      <div className="grid grid-cols-2 gap-4 opacity-50">
        {["First Name","Last Name","Address","City"].map(f => <div key={f}><Tx w={72} h={7} className="mb-1.5" /><Inp ph={f} w="100%" /></div>)}
      </div>
    </div>,
    // Step 3 — Payment
    <div key="pay" className="space-y-4">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {["💳 Credit Card","🅿 PayPal","🍎 Apple Pay"].map((m, i) => (
          <div key={m} className={`h-11 rounded-xl border-2 flex items-center justify-center text-[10px] font-semibold cursor-pointer select-none transition-all duration-150 ${i === 0 ? "border-[#2A2A2A] bg-[#FAFAFA]" : "border-[#E0E0E0] text-[#AAAAAA] hover:border-[#BBBBBB]"}`}>
            {m}
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <div><Tx w={80} h={7} className="mb-1.5" /><Inp ph="•••• •••• •••• ••••" w="100%" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><Tx w={72} h={7} className="mb-1.5" /><Inp ph="MM / YY" w="100%" /></div>
          <div><Tx w={32} h={7} className="mb-1.5" /><Inp ph="•••" w="100%" /></div>
        </div>
        <div><Tx w={80} h={7} className="mb-1.5" /><Inp ph="Name on card" w="100%" /></div>
      </div>
    </div>,
    // Step 4 — Review
    <div key="rev" className="space-y-4">
      {[["Shipping","123 Market St, San Francisco CA"],["Billing","Same as shipping"],["Payment","Visa •••• 4242"]].map(([title, val]) => (
        <div key={title} className="bg-white border border-[#E8E8E8] rounded-xl p-3 space-y-1">
          <Tx w={64} h={8} /><Tx w={200} h={7} />
        </div>
      ))}
      <Hr />
      <div className="space-y-2">
        {["AirPods Pro Max — 1×","MacBook Air M3 — 1×"].map((item, i) => (
          <div key={item} className="flex justify-between"><Tx w={180} h={7} /><Tx w={48} h={7} /></div>
        ))}
      </div>
      <Hr />
      <div className="flex justify-between items-center"><Tx w={40} h={11} /><span className="text-sm font-black text-[#2A2A2A]">$1,996</span></div>
    </div>,
  ]

  if (success) return (
    <div className="bg-white min-h-screen">
      <CustNav onNavigate={onNavigate} cartCount={0} />
      <div className="flex flex-col items-center justify-center py-28 space-y-6" style={{ animation: "wFadeIn2 0.5s ease" }}>
        <div className="w-20 h-20 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white text-3xl" style={{ animation: "wPop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.2s both" }}>✓</div>
        <Hd size="lg" w={320} className="mx-auto" />
        <Tx w={240} h={9} className="mx-auto" />
        <Tx w={200} h={7} className="mx-auto" />
        <div className="flex gap-3 pt-2">
          <Btn label="View Order History →" v="dark" size="lg" onClick={() => onNavigate?.("order-history")} />
          <Btn label="Continue Shopping" v="ghost" size="lg" onClick={() => onNavigate?.("catalog")} />
        </div>
        <style>{`
          @keyframes wFadeIn2 { from{opacity:0} to{opacity:1} }
          @keyframes wPop { from{transform:scale(0) rotate(-10deg)} to{transform:scale(1) rotate(0)} }
        `}</style>
      </div>
    </div>
  )

  return (
    <div className="bg-white">
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />
      <div className="max-w-5xl mx-auto px-8 py-8">
        <Hd size="lg" w={180} className="mb-6" />
        <Steps steps={["Shipping","Billing","Payment","Review"]} active={step} onClickStep={s => { setAnimDir(s < step ? -1 : 1); setAnimating(true); setTimeout(() => { setStep(s); setAnimating(false) }, 250) }} />

        <div className="grid grid-cols-[1fr_300px] gap-6 mt-8">
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-2xl p-6">
            <div style={{ opacity: animating ? 0 : 1, transform: animating ? `translateX(${animDir * 12}px)` : "translateX(0)", transition: "opacity 0.25s ease, transform 0.25s ease" }}>
              {stepContent[step]}
            </div>
            <div className="flex gap-3 mt-6">
              {step > 0 && <Btn label="← Back" v="outline" size="lg" w={100} onClick={back} />}
              <Btn label={step < 3 ? "Continue →" : "Place Order →"} v="dark" size="lg" className="flex-1" onClick={advance} />
            </div>
          </div>

          {/* Summary */}
          <div className="border border-[#E8E8E8] rounded-xl p-5 space-y-4">
            <Tx w={120} h={11} />
            <div className="space-y-3">
              {[1,2].map(i => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <Img w={52} h={52} className="rounded-xl" />
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D4D4D4] border-2 border-white flex items-center justify-center text-[7px] font-bold text-[#888]">{i}</div>
                  </div>
                  <Tx w="60%" h={9} className="flex-1" />
                  <Tx w={40} h={10} />
                </div>
              ))}
            </div>
            <Hr />
            {[["Subtotal","$1,848"],["Shipping","Free"],["Tax","$148"]].map(([k,v]) => (
              <div key={k} className="flex justify-between"><Tx w={64} h={7} /><span className="text-[10px] font-mono text-[#555]">{v}</span></div>
            ))}
            <Hr />
            <div className="flex justify-between items-center"><Tx w={40} h={11} /><span className="text-sm font-black text-[#2A2A2A]">$1,996</span></div>
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Step indicator — completed steps become ✓; clickable to go back" },
        { n: 2, text: "Step content — slides in/out with 250ms ease transition" },
        { n: 3, text: "Step 2 (Billing) — 'Same as shipping' pre-checked, fields dimmed" },
        { n: 4, text: "Step 3 (Payment) — 3 method options; card fields visible" },
        { n: 5, text: "Place Order → animated success screen with ✓ pop animation" },
        { n: 6, text: "Success screen → navigate to Order History or Catalog" },
      ]} />
    </div>
  )
}

// ─── Order History ────────────────────────────────────────────────────────────
export const WireOrderHistory = ({ onNavigate, cartCount = 0 }: WireCompProps) => {
  const [expanded, setExpanded]     = useState<string | null>("ORD-7841")
  const [activeFilter, setFilter]   = useState("All")
  const filters = ["All","Pending","Processing","Shipped","Delivered","Cancelled"]
  const orders = [
    { id:"ORD-7841", date:"Nov 30, 2024", total:"$1,848", status:"Delivered" },
    { id:"ORD-7840", date:"Nov 29, 2024", total:"$999",   status:"Shipped" },
    { id:"ORD-7839", date:"Nov 29, 2024", total:"$1,148", status:"Processing" },
    { id:"ORD-7837", date:"Nov 27, 2024", total:"$698",   status:"Delivered" },
  ]

  return (
    <div className="bg-white">
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Hd size="lg" w={220} /><Tx w={80} h={7} />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Inp ph="⌕  Search by order ID…" icon w={240} />
          <div className="flex gap-1.5 flex-wrap">
            {filters.map(f => (
              <div
                key={f}
                onClick={() => setFilter(f)}
                className={`h-8 px-3 rounded-xl text-[9px] font-bold border cursor-pointer select-none transition-all duration-150 flex items-center ${
                  f === activeFilter ? "bg-[#2A2A2A] text-white border-[#2A2A2A]" : "border-[#D4D4D4] text-[#888] hover:border-[#999]"
                }`}
              >{f}</div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {orders.map(order => (
            <div key={order.id} className="border border-[#E0E0E0] rounded-2xl overflow-hidden">
              <div
                className="p-4 sm:p-5 cursor-pointer hover:bg-[#FAFAFA] transition-colors duration-150"
                onClick={() => setExpanded(e => e === order.id ? null : order.id)}
              >
                <div className="grid grid-cols-4 gap-4 mb-4">
                  {[["Order",order.id],["Date",order.date],["Total",order.total],["Status",order.status]].map(([k,v]) => (
                    <div key={k as string}><Tx w={40} h={6} className="mb-1" /><Tx w={Math.max(56,(v as string).length * 5.5)} h={11} /></div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Img w={52} h={52} className="rounded-xl" />
                    <Img w={52} h={52} className="rounded-xl" />
                    <Tx w={160} h={8} className="self-center ml-2" />
                  </div>
                  <div className="flex gap-2">
                    <Btn label="↓ Invoice" v="ghost" size="sm" />
                    <div className="w-8 h-8 rounded-xl bg-[#F4F4F4] hover:bg-[#EBEBEB] flex items-center justify-center cursor-pointer transition-all duration-200 text-xs text-[#999] select-none" style={{ transform: expanded === order.id ? "rotate(180deg)" : "rotate(0deg)" }}>∨</div>
                  </div>
                </div>
              </div>

              {/* Expanded details */}
              <div
                style={{
                  maxHeight: expanded === order.id ? 400 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                <div className="border-t border-[#F0F0F0] px-5 py-4 bg-[#FAFAFA] space-y-4">
                  {/* Timeline */}
                  <div className="flex items-start">
                    {["Order Placed","Confirmed","Shipped","Delivered"].map((milestone, i) => (
                      <div key={milestone} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center flex-shrink-0">
                          <div className="w-7 h-7 rounded-full bg-[#2A2A2A] border-2 border-[#2A2A2A] text-white flex items-center justify-center text-[9px] font-bold">✓</div>
                          <Tx w={64} h={6} className="mt-2" />
                        </div>
                        {i < 3 && <div className="flex-1 h-0.5 bg-[#2A2A2A] mx-1" />}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-[#E8E8E8] rounded-xl p-3 space-y-1"><Tx w={80} h={7} /><TxB lines={2} short /></div>
                    <div className="bg-white border border-[#E8E8E8] rounded-xl p-3 space-y-1"><Tx w={64} h={7} /><TxB lines={1} /></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Filter tabs — click to switch active status filter" },
        { n: 2, text: "Order card — click to expand/collapse with smooth max-height animation" },
        { n: 3, text: "Expand arrow — rotates 180° when open (CSS transform)" },
        { n: 4, text: "Timeline — all milestones filled for Delivered orders" },
        { n: 5, text: "Invoice — download PDF; link persists after collapse" },
      ]} />
    </div>
  )
}

// ─── User Profile ─────────────────────────────────────────────────────────────
export const WireUserProfile = ({ onNavigate, cartCount = 0 }: WireCompProps) => {
  const [activeTab, setTab]   = useState(0)
  const [saving, setSaving]   = useState(false)
  const [saved,  setSaved]    = useState(false)
  const tabs = ["Personal Info","Addresses","Wishlist","Orders","Settings"]

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false); setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 900)
  }

  return (
    <div className="bg-white">
      <CustNav onNavigate={onNavigate} cartCount={cartCount} />
      <div className="max-w-5xl mx-auto px-8 py-8">
        {/* Profile header */}
        <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-2xl p-6 mb-6 flex items-center gap-5">
          <div className="relative">
            <Pl w={80} h={80} className="!rounded-2xl" />
            <Pl w={28} h={28} className="!rounded-xl absolute -bottom-1 -right-1 cursor-pointer" label="📷" />
          </div>
          <div className="flex-1 space-y-2">
            <Hd size="md" w={160} />
            <Tx w={240} h={7} />
            <div className="flex gap-2 pt-1">
              <Tag text="⭐ VIP Member" v="dark" />
              <Tag text="12 orders" />
              <Tag text="$4,250 spent" />
            </div>
          </div>
          <Btn label="Sign Out" v="outline" onClick={() => onNavigate?.("login")} />
        </div>

        <div className="flex gap-5">
          {/* Tab sidebar */}
          <div className="w-[180px] flex-shrink-0">
            <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-2xl p-2 space-y-0.5">
              {tabs.map((tab, i) => (
                <div
                  key={tab}
                  onClick={() => setTab(i)}
                  className={`flex items-center gap-2.5 h-10 px-3 rounded-xl cursor-pointer select-none transition-all duration-150 ${
                    i === activeTab ? "bg-[#2A2A2A]" : "hover:bg-[#EBEBEB]"
                  }`}
                >
                  <Ico size={15} className={i === activeTab ? "!bg-[#888]" : ""} />
                  <span className={`text-[11px] font-medium ${i === activeTab ? "text-white" : "text-[#777]"}`}>{tab}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-[#F8F8F8] border border-[#E8E8E8] rounded-2xl p-5">
            {activeTab === 0 && (
              <div style={{ animation: "wFadeIn3 0.2s ease" }}>
                <Tx w={180} h={12} className="mb-5" />
                <div className="grid grid-cols-2 gap-4 mb-5">
                  {["First Name","Last Name","Email","Phone","Date of Birth","Gender"].map(f => (
                    <div key={f}><Tx w={f.length * 5} h={7} className="mb-1.5" /><Inp ph={f} w="100%" /></div>
                  ))}
                </div>
                <Btn label={saved ? "✓ Saved!" : saving ? "Saving…" : "Save Changes"} v="dark" onClick={handleSave} />
              </div>
            )}
            {activeTab === 1 && (
              <div style={{ animation: "wFadeIn3 0.2s ease" }} className="space-y-3">
                <div className="flex justify-between mb-4"><Tx w={80} h={12} /><Btn label="+ Add Address" v="ghost" size="sm" /></div>
                {[1,2].map(i => (
                  <div key={i} className="bg-white border border-[#E4E4E4] rounded-xl p-4 space-y-2">
                    <div className="flex justify-between"><Tx w={48} h={10} />{i === 1 && <Tag text="Default" />}</div>
                    <TxB lines={3} short />
                    <div className="flex gap-2"><Btn label="Edit" v="ghost" size="sm" /><Btn label="Delete" v="outline" size="sm" /></div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 2 && (
              <div style={{ animation: "wFadeIn3 0.2s ease" }} className="space-y-3">
                <Tx w={80} h={12} className="mb-4" />
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white border border-[#E4E4E4] rounded-xl p-3 flex gap-3 hover:shadow-sm transition-shadow duration-150">
                    <Img w={64} h={64} className="rounded-xl flex-shrink-0" />
                    <div className="flex-1 space-y-1.5"><Tx w="55%" h={7} /><Tx w="85%" h={10} /><Tx w="40%" h={10} /></div>
                    <div className="flex flex-col gap-2">
                      <Btn label="+ Cart" v="dark" size="sm" onClick={onAddToCart} />
                      <Btn label="Remove" v="ghost" size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 3 && (
              <div style={{ animation: "wFadeIn3 0.2s ease" }}>
                <Btn label="View all orders →" v="ghost" size="sm" className="mb-4" onClick={() => onNavigate?.("order-history")} />
                <div className="space-y-2">
                  {["ORD-7841","ORD-7840","ORD-7839"].map(id => (
                    <div key={id} className="bg-white border border-[#EBEBEB] rounded-xl p-3 flex justify-between items-center hover:shadow-sm transition-shadow duration-150 cursor-pointer" onClick={() => onNavigate?.("order-history")}>
                      <Tx w={80} h={9} />
                      <div className="flex items-center gap-3"><Tx w={64} h={7} /><Tag text="Delivered" v="dark" /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 4 && (
              <div style={{ animation: "wFadeIn3 0.2s ease" }} className="space-y-5">
                <Tx w={80} h={12} className="mb-3" />
                {["Email notifications","Push notifications","Order updates","Promotional emails","Security alerts"].map(setting => (
                  <div key={setting} className="flex items-center justify-between">
                    <Tx w={setting.length * 5.5} h={9} />
                    <div className="w-9 h-5 bg-[#D4D4D4] rounded-full flex items-center px-0.5 cursor-pointer hover:bg-[#BBBBBB] transition-colors duration-200 select-none">
                      <div className="w-4 h-4 rounded-full bg-white shadow" />
                    </div>
                  </div>
                ))}
                <Hr />
                <Btn label="Change Password" v="ghost" size="sm" />
                <Btn label="Enable 2FA" v="ghost" size="sm" />
                <Hr />
                <Btn label="Delete Account" v="outline" size="sm" />
              </div>
            )}
          </div>
        </div>
      </div>
      <AnnPanel items={[
        { n: 1, text: "Tab nav — click any tab; content fades in with 0.2s ease" },
        { n: 2, text: "Save Changes — shows loading → '✓ Saved!' feedback state" },
        { n: 3, text: "Orders tab → 'View all orders' navigates to Order History" },
        { n: 4, text: "Wishlist → 'Add to Cart' updates cart count in nav" },
        { n: 5, text: "Settings — toggle switches (visual demo, not wired)" },
      ]} />
      <style>{`@keyframes wFadeIn3 { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }`}</style>
    </div>
  )
}
