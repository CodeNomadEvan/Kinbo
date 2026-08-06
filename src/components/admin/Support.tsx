import { useState } from "react"
import { Search, Send, AlertTriangle, Clock, Check, X } from "lucide-react"
import { tickets } from "../../data/mockData"

type Ticket = typeof tickets[0]

const priorityColors = {
  low: "bg-zinc-700/60 text-zinc-400",
  medium: "bg-blue-500/15 text-blue-400",
  high: "bg-amber-500/15 text-amber-400",
  urgent: "bg-red-500/15 text-red-400",
}
const statusColors = {
  open: "bg-red-500/15 text-red-400",
  "in-progress": "bg-amber-500/15 text-amber-400",
  resolved: "bg-green-500/15 text-green-400",
  closed: "bg-zinc-700/50 text-zinc-500",
}

export default function Support() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket>(tickets[0])
  const [search, setSearch] = useState("")
  const [reply, setReply] = useState("")
  const [messages, setMessages] = useState(tickets[0].messages)

  const handleSelectTicket = (t: Ticket) => {
    setSelectedTicket(t)
    setMessages(t.messages)
    setReply("")
  }

  const sendReply = () => {
    if (!reply.trim()) return
    setMessages(prev => [...prev, { sender: "Support Agent", text: reply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isAdmin: true }])
    setReply("")
  }

  const filtered = tickets.filter(t => !search || t.subject.toLowerCase().includes(search.toLowerCase()) || t.customer.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)] min-h-0">
      {/* Ticket list */}
      <div className="w-72 shrink-0 flex flex-col gap-3">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Open", value: tickets.filter(t => t.status === "open").length, color: "text-red-400" },
            { label: "In Progress", value: tickets.filter(t => t.status === "in-progress").length, color: "text-amber-400" },
          ].map(s => (
            <div key={s.label} className="bg-zinc-900/60 border border-white/[0.06] rounded-xl p-3 text-center">
              <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tickets…" className="w-full h-8 pl-8 pr-3 bg-zinc-900 border border-white/[0.06] rounded-xl text-xs text-zinc-300 outline-none focus:border-indigo-500/40 transition-colors placeholder:text-zinc-600" />
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {filtered.map(t => (
            <button key={t.id} onClick={() => handleSelectTicket(t)} className={`w-full text-left p-3 rounded-xl border transition-all ${selectedTicket.id === t.id ? "border-indigo-500/30 bg-indigo-500/5" : "border-white/[0.04] bg-zinc-900/40 hover:border-white/[0.08]"}`}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${statusColors[t.status as keyof typeof statusColors]}`}>{t.status}</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${priorityColors[t.priority as keyof typeof priorityColors]}`}>{t.priority}</span>
              </div>
              <p className="text-xs font-semibold text-zinc-200 mb-1 line-clamp-2 leading-snug">{t.subject}</p>
              <p className="text-[10px] text-zinc-500">{t.customer}</p>
              <p className="text-[10px] text-zinc-600 mt-1">{t.date}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat panel */}
      <div className="flex-1 min-w-0 flex flex-col bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-bold text-indigo-400">{selectedTicket.id}</span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${priorityColors[selectedTicket.priority as keyof typeof priorityColors]}`}>{selectedTicket.priority}</span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${statusColors[selectedTicket.status as keyof typeof statusColors]}`}>{selectedTicket.status}</span>
            </div>
            <h2 className="text-sm font-bold text-zinc-100 truncate">{selectedTicket.subject}</h2>
            <p className="text-xs text-zinc-500 mt-0.5">{selectedTicket.customer} · {selectedTicket.email}</p>
          </div>
          <div className="flex gap-1.5 shrink-0">
            {["In Progress", "Resolve", "Close"].map((action, i) => (
              <button key={action} className={`h-8 px-3 rounded-xl text-xs font-semibold transition-all ${i === 0 ? "bg-amber-500/15 text-amber-400 hover:bg-amber-500/25" : i === 1 ? "bg-green-500/15 text-green-400 hover:bg-green-500/25" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>{action}</button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.isAdmin ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0 ${msg.isAdmin ? "bg-indigo-500" : "bg-gradient-to-br from-zinc-600 to-zinc-700"}`}>
                {msg.isAdmin ? "SC" : selectedTicket.customer.split(" ").map(n => n[0]).join("")}
              </div>
              <div className={`max-w-[75%] ${msg.isAdmin ? "items-end" : "items-start"} flex flex-col gap-1`}>
                <div className={`flex items-center gap-2 ${msg.isAdmin ? "flex-row-reverse" : ""}`}>
                  <span className="text-xs font-semibold text-zinc-300">{msg.sender}</span>
                  <span className="text-[10px] text-zinc-600">{msg.time}</span>
                </div>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.isAdmin ? "bg-indigo-500/20 text-indigo-100 rounded-tr-sm" : "bg-zinc-800 text-zinc-200 rounded-tl-sm"}`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reply box */}
        <div className="p-4 border-t border-white/[0.06] shrink-0">
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <textarea
                value={reply}
                onChange={e => setReply(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendReply() } }}
                placeholder="Write a reply… (Enter to send, Shift+Enter for new line)"
                rows={3}
                className="w-full px-4 py-3 bg-zinc-800 border border-white/[0.08] rounded-2xl text-sm text-zinc-100 outline-none focus:border-indigo-500/50 transition-colors placeholder:text-zinc-600 resize-none"
              />
              <p className="text-[10px] text-zinc-600 mt-1">Press Enter to send · Shift+Enter for new line</p>
            </div>
            <button onClick={sendReply} disabled={!reply.trim()} className="w-10 h-10 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white rounded-2xl flex items-center justify-center transition-all shadow-lg shadow-indigo-500/20 shrink-0">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
