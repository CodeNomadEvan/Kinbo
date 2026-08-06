import { useState } from "react"
import { Eye, EyeOff, ArrowRight, Zap, Check } from "lucide-react"

interface Props {
  mode: "login" | "register"
  onNavigate: (page: string) => void
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", ok: password.length >= 8 },
    { label: "Uppercase letter", ok: /[A-Z]/.test(password) },
    { label: "Number", ok: /\d/.test(password) },
    { label: "Special character", ok: /[!@#$%^&*]/.test(password) },
  ]
  const score = checks.filter(c => c.ok).length
  const colors = ["bg-zinc-700", "bg-red-500", "bg-orange-500", "bg-amber-500", "bg-green-500"]
  const labels = ["", "Weak", "Fair", "Good", "Strong"]

  if (!password) return null

  return (
    <div className="mt-3 space-y-2">
      <div className="flex gap-1">
        {[1,2,3,4].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= score ? colors[score] : "bg-zinc-800"}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${score >= 3 ? "text-green-400" : score >= 2 ? "text-amber-400" : "text-red-400"}`}>{labels[score]}</p>
      <div className="grid grid-cols-2 gap-1">
        {checks.map(c => (
          <div key={c.label} className={`flex items-center gap-1.5 text-xs ${c.ok ? "text-green-400" : "text-zinc-600"}`}>
            <Check size={10} className={c.ok ? "text-green-400" : "text-zinc-700"} />
            {c.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AuthPages({ mode, onNavigate }: Props) {
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [password, setPassword] = useState("")
  const [forgotMode, setForgotMode] = useState(false)

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left panel — brand */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0f0f23 0%, #1a1040 50%, #0f1923 100%)" }}>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-600/25 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-[80px]" />
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>
        <div className="relative z-10 flex flex-col p-12 justify-between w-full">
          <button onClick={() => onNavigate("landing")} className="flex items-center gap-2 font-bold text-xl">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <span className="text-zinc-50">Kinbo</span>
          </button>
          <div>
            <h2 className="text-4xl font-black text-zinc-50 leading-tight mb-4">
              Your premium<br />
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">shopping</span><br />
              destination.
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-8">Join over 2 million customers who trust Kinbo for their tech purchases.</p>
            <div className="space-y-3">
              {["50,000+ premium products", "Free returns within 30 days", "24/7 customer support", "Exclusive member deals"].map(f => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                    <Check size={10} className="text-indigo-400" />
                  </div>
                  <span className="text-sm text-zinc-300">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex -space-x-2">
            {["SC","MJ","EW","JB","OD"].map((av, i) => (
              <div key={i} className="w-9 h-9 rounded-full border-2 border-zinc-900 bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white">{av}</div>
            ))}
            <div className="w-9 h-9 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">2M+</div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <button onClick={() => onNavigate("landing")} className="flex lg:hidden items-center gap-2 font-bold text-lg mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="text-zinc-50">Kinbo</span>
          </button>

          {forgotMode ? (
            <>
              <h1 className="text-2xl font-black text-zinc-50 mb-1">Forgot password?</h1>
              <p className="text-zinc-500 text-sm mb-8">Enter your email and we&apos;ll send a reset link.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Email address</label>
                  <input type="email" placeholder="you@example.com" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                </div>
                <button className="w-full h-11 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
                  Send Reset Link <ArrowRight size={15} />
                </button>
                <button onClick={() => setForgotMode(false)} className="w-full text-sm text-zinc-500 hover:text-zinc-300 transition-colors text-center">← Back to sign in</button>
              </div>
            </>
          ) : mode === "login" ? (
            <>
              <h1 className="text-2xl font-black text-zinc-50 mb-1">Welcome back</h1>
              <p className="text-zinc-500 text-sm mb-8">Sign in to your Kinbo account.</p>

              {/* Social */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: "Google", icon: "G" },
                  { label: "GitHub", icon: "⌬" },
                ].map(s => (
                  <button key={s.label} className="h-11 flex items-center justify-center gap-2 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:border-white/[0.12] transition-all">
                    <span className="font-bold text-base">{s.icon}</span> {s.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-white/[0.06]" />
                <span className="text-xs text-zinc-600 font-medium">or continue with email</span>
                <div className="flex-1 h-px bg-white/[0.06]" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Email address</label>
                  <input type="email" placeholder="you@example.com" defaultValue="sarah@example.com" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Password</label>
                    <button onClick={() => setForgotMode(true)} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</button>
                  </div>
                  <div className="relative">
                    <input type={showPass ? "text" : "password"} placeholder="••••••••" defaultValue="password123" className="w-full h-11 px-4 pr-10 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                    <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="w-4 h-4 rounded border-white/10 bg-zinc-800 accent-indigo-500" defaultChecked />
                  <label htmlFor="remember" className="text-sm text-zinc-400 cursor-pointer">Remember me for 30 days</label>
                </div>
                <button onClick={() => onNavigate("landing")} className="w-full h-11 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
                  Sign In <ArrowRight size={15} />
                </button>
              </div>

              <p className="text-center text-sm text-zinc-500 mt-6">
                Don&apos;t have an account?{" "}
                <button onClick={() => onNavigate("register")} className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">Create one free</button>
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-black text-zinc-50 mb-1">Create account</h1>
              <p className="text-zinc-500 text-sm mb-8">Start shopping with 2M+ customers.</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {[{ label: "Google", icon: "G" }, { label: "GitHub", icon: "⌬" }].map(s => (
                  <button key={s.label} className="h-11 flex items-center justify-center gap-2 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:border-white/[0.12] transition-all">
                    <span className="font-bold text-base">{s.icon}</span> {s.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-white/[0.06]" />
                <span className="text-xs text-zinc-600 font-medium">or sign up with email</span>
                <div className="flex-1 h-px bg-white/[0.06]" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5">First name</label>
                    <input type="text" placeholder="Sarah" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Last name</label>
                    <input type="text" placeholder="Chen" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Email address</label>
                  <input type="email" placeholder="you@example.com" className="w-full h-11 px-4 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showPass ? "text" : "password"} placeholder="Create a strong password" value={password} onChange={e => setPassword(e.target.value)} className="w-full h-11 px-4 pr-10 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                    <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  <PasswordStrength password={password} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Confirm password</label>
                  <div className="relative">
                    <input type={showConfirm ? "text" : "password"} placeholder="Confirm password" className="w-full h-11 px-4 pr-10 bg-zinc-900 border border-white/[0.08] rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600" />
                    <button onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                      {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" id="terms" className="w-4 h-4 mt-0.5 rounded border-white/10 bg-zinc-800 accent-indigo-500" />
                  <label htmlFor="terms" className="text-sm text-zinc-400 cursor-pointer leading-relaxed">
                    I agree to Kinbo&apos;s <span className="text-indigo-400">Terms of Service</span> and <span className="text-indigo-400">Privacy Policy</span>
                  </label>
                </div>
                <button onClick={() => onNavigate("landing")} className="w-full h-11 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
                  Create Account <ArrowRight size={15} />
                </button>
              </div>

              <p className="text-center text-sm text-zinc-500 mt-6">
                Already have an account?{" "}
                <button onClick={() => onNavigate("login")} className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">Sign in</button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
