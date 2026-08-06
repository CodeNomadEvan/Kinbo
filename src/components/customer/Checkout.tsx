import { useState } from "react"
import { Check, CreditCard, MapPin, ShoppingBag, ChevronRight, Package } from "lucide-react"

interface Props { onNavigate: (page: string) => void }

const steps = ["Shipping", "Billing", "Payment", "Review"]

function Input({ label, placeholder, type = "text", half = false }: { label: string; placeholder: string; type?: string; half?: boolean }) {
  return (
    <div className={half ? "col-span-1" : "col-span-2"}>
      <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{label}</label>
      <input type={type} placeholder={placeholder} className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
    </div>
  )
}

export default function Checkout({ onNavigate }: Props) {
  const [step, setStep] = useState(0)
  const [success, setSuccess] = useState(false)

  const orderItems = [
    { name: "AirPods Pro Max", qty: 1, price: 549, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop" },
    { name: "MacBook Air M3", qty: 1, price: 1299, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=80&h=80&fit=crop" },
  ]
  const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0)

  if (success) {
    return (
      <div className="min-h-screen bg-zinc-950 pt-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          {/* Success animation */}
          <div className="w-24 h-24 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <Check size={28} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 text-sm text-green-400 font-medium mb-4">
            <Package size={14} /> Order Confirmed
          </div>
          <h1 className="text-3xl font-black text-zinc-50 mb-3">You&apos;re all set!</h1>
          <p className="text-zinc-400 text-base mb-2">Order <span className="text-indigo-400 font-bold">#ORD-7842</span> has been placed successfully.</p>
          <p className="text-zinc-500 text-sm mb-8">We&apos;ve sent a confirmation email to <span className="text-zinc-300">sarah@example.com</span></p>

          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5 mb-6 text-left">
            <h3 className="text-sm font-bold text-zinc-300 mb-3">Order Summary</h3>
            {orderItems.map(item => (
              <div key={item.name} className="flex items-center gap-3 mb-2">
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover bg-zinc-800" />
                <span className="flex-1 text-sm text-zinc-300">{item.name}</span>
                <span className="text-sm font-bold text-zinc-100">${item.price}</span>
              </div>
            ))}
            <div className="border-t border-white/[0.06] pt-3 mt-3 flex justify-between text-sm font-bold">
              <span className="text-zinc-400">Total</span>
              <span className="text-zinc-50">${(subtotal).toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => onNavigate("order-history")} className="h-11 rounded-2xl border border-white/[0.08] text-zinc-300 hover:bg-white/5 text-sm font-semibold transition-all">Track Order</button>
            <button onClick={() => onNavigate("catalog")} className="h-11 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20">Keep Shopping</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-black text-zinc-50 mb-8">Checkout</h1>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => i < step && setStep(i)} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? "bg-green-500 text-white cursor-pointer" : i === step ? "bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-500"}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </button>
                <span className={`text-sm font-semibold hidden sm:block ${i === step ? "text-zinc-100" : i < step ? "text-green-400" : "text-zinc-600"}`}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`flex-1 h-px mx-3 ${i < step ? "bg-green-500/40" : "bg-white/[0.06]"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Form */}
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-6">
            {step === 0 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <MapPin size={18} className="text-indigo-400" />
                  <h2 className="text-base font-bold text-zinc-100">Shipping Address</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First Name" placeholder="Sarah" half />
                  <Input label="Last Name" placeholder="Chen" half />
                  <Input label="Email Address" placeholder="sarah@example.com" type="email" />
                  <Input label="Phone Number" placeholder="+1 (555) 0101" />
                  <Input label="Street Address" placeholder="123 Main Street" />
                  <Input label="Apartment / Suite" placeholder="Apt 4B (optional)" />
                  <Input label="City" placeholder="San Francisco" half />
                  <Input label="State" placeholder="California" half />
                  <Input label="ZIP Code" placeholder="94105" half />
                  <Input label="Country" placeholder="United States" half />
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <input type="checkbox" id="saveAddr" className="w-4 h-4 accent-indigo-500" defaultChecked />
                  <label htmlFor="saveAddr" className="text-sm text-zinc-400">Save this address for future orders</label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <CreditCard size={18} className="text-indigo-400" />
                  <h2 className="text-base font-bold text-zinc-100">Billing Address</h2>
                </div>
                <div className="mb-4">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-indigo-500" />
                    <span className="text-sm text-zinc-300 font-medium">Same as shipping address</span>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-4 opacity-40 pointer-events-none">
                  <Input label="First Name" placeholder="Sarah" half />
                  <Input label="Last Name" placeholder="Chen" half />
                  <Input label="Street Address" placeholder="123 Main Street" />
                  <Input label="City" placeholder="San Francisco" half />
                  <Input label="ZIP Code" placeholder="94105" half />
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <CreditCard size={18} className="text-indigo-400" />
                  <h2 className="text-base font-bold text-zinc-100">Payment Method</h2>
                </div>
                <div className="space-y-3 mb-6">
                  {["Credit / Debit Card", "PayPal", "Apple Pay", "Google Pay"].map((method, i) => (
                    <label key={method} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${i === 0 ? "border-indigo-500/50 bg-indigo-500/5" : "border-white/[0.06] hover:border-white/[0.12]"}`}>
                      <input type="radio" name="payment" defaultChecked={i === 0} className="accent-indigo-500" />
                      <span className="text-sm font-medium text-zinc-200">{method}</span>
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Card Number</label>
                    <input type="text" placeholder="4242 4242 4242 4242" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                  </div>
                  <Input label="Cardholder Name" placeholder="Sarah Chen" half />
                  <Input label="Expiry Date" placeholder="12/27" half />
                  <Input label="CVV" placeholder="123" half />
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <ShoppingBag size={18} className="text-indigo-400" />
                  <h2 className="text-base font-bold text-zinc-100">Review Order</h2>
                </div>
                <div className="space-y-3 mb-5">
                  {orderItems.map(item => (
                    <div key={item.name} className="flex items-center gap-4 bg-zinc-800/50 rounded-2xl p-3">
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover bg-zinc-700" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-zinc-100">{item.name}</p>
                        <p className="text-xs text-zinc-500">Qty: {item.qty}</p>
                      </div>
                      <p className="text-sm font-bold text-zinc-100">${item.price}</p>
                    </div>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { title: "Shipping to", content: "123 Main Street, San Francisco, CA 94105" },
                    { title: "Payment", content: "Visa ending in 4242" },
                  ].map(section => (
                    <div key={section.title} className="bg-zinc-800/50 rounded-xl p-4">
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">{section.title}</p>
                      <p className="text-sm text-zinc-200">{section.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-6">
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)} className="h-11 px-6 rounded-2xl border border-white/[0.08] text-zinc-300 hover:bg-white/5 text-sm font-semibold transition-all">
                  Back
                </button>
              )}
              <button
                onClick={() => step < 3 ? setStep(s => s + 1) : setSuccess(true)}
                className="flex-1 h-11 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
              >
                {step < 3 ? <><span>Continue</span><ChevronRight size={16} /></> : <><Check size={16} />Place Order</>}
              </button>
            </div>
          </div>

          {/* Summary sidebar */}
          <div className="bg-zinc-900/60 border border-white/[0.06] rounded-2xl p-5 h-fit">
            <h3 className="text-sm font-bold text-zinc-100 mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {orderItems.map(item => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-zinc-800" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-zinc-600 rounded-full text-[10px] font-bold text-zinc-200 flex items-center justify-center">{item.qty}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-zinc-200 truncate">{item.name}</p>
                  </div>
                  <p className="text-sm font-bold text-zinc-100 shrink-0">${item.price}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/[0.06] pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-zinc-400">Subtotal</span><span className="text-zinc-200">${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-sm"><span className="text-zinc-400">Shipping</span><span className="text-green-400 font-medium">Free</span></div>
              <div className="flex justify-between text-sm"><span className="text-zinc-400">Tax</span><span className="text-zinc-200">${Math.round(subtotal * 0.08).toLocaleString()}</span></div>
              <div className="flex justify-between text-base font-black pt-2 border-t border-white/[0.06]">
                <span className="text-zinc-100">Total</span>
                <span className="text-zinc-50">${(subtotal + Math.round(subtotal * 0.08)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
