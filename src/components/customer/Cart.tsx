import { useState } from "react"
import { Trash2, Plus, Minus, Tag, ShoppingBag, ArrowRight, X } from "lucide-react"
import { products } from "../../data/mockData"

interface CartItem { id: string; productId: string; qty: number }
interface Props { onNavigate: (page: string) => void; cartItems: CartItem[] }

export default function Cart({ onNavigate, cartItems }: Props) {
  const [items, setItems] = useState(() =>
    cartItems.length > 0
      ? cartItems.map(ci => ({ ...ci, product: products.find(p => p.id === ci.productId)! })).filter(i => i.product)
      : [
          { id: "1", productId: "p1", qty: 1, product: products[0] },
          { id: "2", productId: "p3", qty: 1, product: products[2] },
          { id: "3", productId: "p9", qty: 2, product: products[8] },
        ]
  )
  const [coupon, setCoupon] = useState("")
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState("")

  const updateQty = (id: string, delta: number) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }
  const remove = (id: string) => setItems(prev => prev.filter(i => i.id !== id))

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "KINBO20") { setCouponApplied(true); setCouponError("") }
    else { setCouponError("Invalid code"); setCouponApplied(false) }
  }

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0)
  const discount = couponApplied ? Math.round(subtotal * 0.2) : 0
  const shipping = subtotal > 50 ? 0 : 9.99
  const total = subtotal - discount + shipping

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={32} className="text-zinc-600" />
          </div>
          <h2 className="text-2xl font-black text-zinc-100 mb-2">Your cart is empty</h2>
          <p className="text-zinc-500 mb-6">Looks like you haven&apos;t added anything yet.</p>
          <button onClick={() => onNavigate("catalog")} className="h-11 px-8 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-2xl transition-all">Browse Products</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-zinc-50">Shopping Cart</h1>
          <span className="text-sm text-zinc-500">{items.reduce((s, i) => s + i.qty, 0)} items</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          {/* Cart items */}
          <div className="space-y-3">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-[1fr_120px_100px_80px] gap-4 px-4 text-xs font-bold text-zinc-600 uppercase tracking-wider">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Price</span>
              <span />
            </div>

            {items.map(item => (
              <div key={item.id} className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-4 flex flex-col sm:grid sm:grid-cols-[1fr_120px_100px_80px] gap-4 items-start sm:items-center">
                {/* Product */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-950 shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 font-medium">{item.product.brand}</p>
                    <p className="text-sm font-semibold text-zinc-100 truncate">{item.product.name}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">Color: {item.product.colors[0]}</p>
                  </div>
                </div>

                {/* Qty */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-1 bg-zinc-800 rounded-xl border border-white/[0.06]">
                    <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"><Minus size={12} /></button>
                    <span className="w-6 text-center text-sm font-bold text-zinc-100">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"><Plus size={12} /></button>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right w-full sm:w-auto">
                  <p className="text-base font-black text-zinc-50">${(item.product.price * item.qty).toLocaleString()}</p>
                  {item.qty > 1 && <p className="text-xs text-zinc-600">${item.product.price} each</p>}
                </div>

                {/* Remove */}
                <div className="flex justify-end w-full sm:w-auto sm:justify-center">
                  <button onClick={() => remove(item.id)} className="w-8 h-8 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}

            {/* Continue shopping */}
            <button onClick={() => onNavigate("catalog")} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-indigo-400 transition-colors mt-2">
              ← Continue Shopping
            </button>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5">
              <h2 className="text-base font-bold text-zinc-100 mb-4">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-zinc-400 mb-2 block">Coupon Code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input
                      value={coupon}
                      onChange={e => { setCoupon(e.target.value); setCouponError("") }}
                      placeholder="KINBO20"
                      className="w-full h-9 pl-9 pr-3 bg-zinc-800 border border-white/[0.06] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600"
                    />
                  </div>
                  <button onClick={applyCoupon} disabled={!coupon} className="h-9 px-4 bg-indigo-500/20 hover:bg-indigo-500 text-indigo-400 hover:text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-40">Apply</button>
                </div>
                {couponApplied && <p className="text-xs text-green-400 mt-1.5">✓ 20% discount applied!</p>}
                {couponError && <p className="text-xs text-red-400 mt-1.5">✗ {couponError}</p>}
              </div>

              <div className="space-y-2.5 border-t border-white/[0.06] pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-zinc-200 font-medium">${subtotal.toLocaleString()}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400 flex items-center gap-1"><X size={12} />Discount (20%)</span>
                    <span className="text-green-400 font-medium">-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Shipping</span>
                  <span className={shipping === 0 ? "text-green-400 font-medium" : "text-zinc-200 font-medium"}>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                </div>
                {shipping > 0 && <p className="text-xs text-zinc-600">Add ${(50 - subtotal).toFixed(2)} more for free shipping</p>}
                <div className="flex justify-between text-base font-black pt-2 border-t border-white/[0.06]">
                  <span className="text-zinc-100">Total</span>
                  <span className="text-zinc-50">${total.toLocaleString()}</span>
                </div>
              </div>

              <button onClick={() => onNavigate("checkout")} className="w-full h-12 mt-5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20">
                Checkout <ArrowRight size={16} />
              </button>

              <div className="mt-4 flex justify-center gap-4">
                {["visa", "mc", "amex", "paypal"].map(p => (
                  <div key={p} className="h-6 px-2 bg-zinc-800 border border-white/[0.06] rounded text-[9px] font-bold text-zinc-500 flex items-center uppercase">{p}</div>
                ))}
              </div>
            </div>

            {/* Promo callout */}
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4">
              <p className="text-xs font-bold text-indigo-300 mb-1">💡 Pro tip</p>
              <p className="text-xs text-indigo-400/80">Use code <span className="font-bold">KINBO20</span> for 20% off your order today only!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
