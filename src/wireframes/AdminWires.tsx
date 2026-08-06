import { useState } from "react"
import {
  Pl, Img, Tx, TxB, Hd, Btn, Inp, Sel, Hr, Tag, Av, Ico, ProgBar,
  Chart, KpiCard, AdminFrame, WireModal, WireDrawer, SectionLbl, AnnPanel,
} from "./WirePrim"
import type { WireCompProps } from "./WireframeViewer"

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
export const WireDashboard = ({ onNavigate }: WireCompProps) => {
  const [dateRange, setDateRange] = useState("Last 30 days")

  return (
    <AdminFrame active="Dashboard" onNavigate={onNavigate}>
      <SectionLbl text="01 — KPI cards" className="mb-4" />
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { title: "Total Revenue",   change: "▲ 18%" },
          { title: "Total Orders",    change: "▲ 12%" },
          { title: "Active Customers",change: "▲  7%" },
          { title: "Total Products",  change: "▼  2%" },
        ].map((kpi, i) => (
          <KpiCard key={i} title={kpi.title} change={kpi.change} onClick={() => i === 0 && onNavigate?.("analytics")} />
        ))}
      </div>

      <div className="grid grid-cols-[1fr_340px] gap-4 mb-4">
        <div>
          <SectionLbl text="02 — Revenue (30d)" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <Tx w={100} h={10} />
              <div className="flex gap-1.5">
                {["7d","30d","90d"].map(r => (
                  <div
                    key={r}
                    onClick={() => setDateRange(r)}
                    className={`h-6 px-3 rounded-lg text-[9px] font-bold cursor-pointer select-none transition-all duration-150 flex items-center ${dateRange === r ? "bg-[#2A2A2A] text-white" : "bg-[#EBEBEB] text-[#888] hover:bg-[#E0E0E0]"}`}
                  >{r}</div>
                ))}
              </div>
            </div>
            <Chart type="area" w="100%" h={200} />
          </div>
        </div>
        <div>
          <SectionLbl text="03 — Daily orders" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3"><Tx w={80} h={10} /><Sel ph="This week" w={120} /></div>
            <Chart type="bar" w="100%" h={200} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_300px] gap-4 mb-4">
        {/* Recent orders */}
        <div>
          <SectionLbl text="04 — Recent orders" note="Click row → Order Management" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
            <div className="grid grid-cols-[1fr_100px_80px_80px] gap-3 px-4 py-2.5 bg-[#EFEFEF] border-b border-[#E0E0E0]">
              {["Customer","Amount","Status",""].map(h => <Tx key={h} w={h.length * 6} h={8} />)}
            </div>
            {["Sarah Chen","Marcus Johnson","Emma Wilson","James Brown","Olivia Davis"].map((name, i) => (
              <div
                key={i}
                onClick={() => onNavigate?.("orders")}
                className={`grid grid-cols-[1fr_100px_80px_80px] gap-3 px-4 py-3 items-center cursor-pointer hover:bg-white transition-colors duration-150 ${i < 4 ? "border-b border-[#F0F0F0]" : ""}`}
              >
                <div className="flex items-center gap-2.5"><Av size={28} /><Tx w={100} h={8} /></div>
                <Tx w={44} h={9} />
                <Tag text={["Delivered","Shipped","Processing","Pending","Delivered"][i]} v={[0,4].includes(i) ? "dark" : "outline"} />
                <Ico size={20} onClick={() => onNavigate?.("orders")} />
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div>
          <SectionLbl text="05 — Low stock" note="Click → Inventory" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4 space-y-3">
            {[["AirPods Pro",3,"8%"],["Switch OLED",5,"14%"],["Pixel Watch",8,"21%"],["Kindle",12,"32%"]].map(([name,stock,pct]) => (
              <div
                key={name as string}
                onClick={() => onNavigate?.("inventory")}
                className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity duration-150"
              >
                <Img w={36} h={36} className="rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between"><Tx w="60%" h={8} /><span className="text-[9px] font-bold font-mono text-[#999]">{stock}</span></div>
                  <ProgBar pct={pct as string} h={4} />
                </div>
              </div>
            ))}
            <Btn label="View all inventory →" v="ghost" size="sm" w="100%" onClick={() => onNavigate?.("inventory")} />
          </div>
        </div>
      </div>

      <SectionLbl text="06 — Quick actions" className="mb-2" />
      <div className="grid grid-cols-4 gap-3">
        {[["Add Product","products"],["Create Order","orders"],["Add Customer","customers"],["View Reports","analytics"]].map(([action, page]) => (
          <Btn key={action} label={action as string} v="ghost" w="100%" className="h-12 rounded-xl border border-[#E0E0E0]" onClick={() => onNavigate?.(page as string)} />
        ))}
      </div>

      <AnnPanel items={[
        { n: 1, text: "KPI cards — hover lifts; 'Revenue' card links to Analytics" },
        { n: 2, text: "Date range toggle — 7d / 30d / 90d switches active state" },
        { n: 3, text: "Recent orders — hover row highlight; click → Order Management" },
        { n: 4, text: "Low-stock items — click any item → Inventory" },
        { n: 5, text: "Quick actions — each button navigates to the relevant section" },
      ]} />
    </AdminFrame>
  )
}

// ─── Customer Management ──────────────────────────────────────────────────────
export const WireCustomers = ({ onNavigate }: WireCompProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selected, setSelected]     = useState<string | null>(null)
  const [activeFilter, setFilter]   = useState("All")

  const customers = [
    { name: "Sarah Chen",       tier: "VIP",     spent: "$18,420", status: "Active" },
    { name: "Marcus Johnson",   tier: "Regular", spent: "$4,200",  status: "Active" },
    { name: "Emma Wilson",      tier: "VIP",     spent: "$9,100",  status: "Active" },
    { name: "James Brown",      tier: "Regular", spent: "$2,890",  status: "Inactive" },
    { name: "Olivia Davis",     tier: "Regular", spent: "$3,100",  status: "Active" },
    { name: "Liam Garcia",      tier: "New",     spent: "$548",    status: "Active" },
    { name: "Sophia Martinez",  tier: "Regular", spent: "$6,200",  status: "Active" },
    { name: "Noah Thompson",    tier: "Inactive",spent: "$0",      status: "Inactive" },
  ]

  const openDrawer = (name: string) => {
    setSelected(name)
    setDrawerOpen(true)
  }

  return (
    <AdminFrame active="Customers" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={240} />
        <Btn label="+ Add Customer" v="dark" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[["Total Customers","8,294"],["Active","7,021"],["New (30d)","342"],["Avg LTV","$4,250"]].map(([label, val]) => (
          <div key={label} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3.5">
            <Tx w={96} h={7} className="mb-1.5" /><Hd size="md" w={80} />
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-1.5 mb-4 flex-wrap">
        {["All","Active","Inactive","VIP","New"].map(f => (
          <div
            key={f}
            onClick={() => setFilter(f)}
            className={`h-7 px-3 rounded-xl text-[9px] font-bold border cursor-pointer select-none transition-all duration-150 flex items-center ${
              f === activeFilter ? "bg-[#2A2A2A] text-white border-[#2A2A2A]" : "border-[#D4D4D4] text-[#888] hover:border-[#999]"
            }`}
          >{f}</div>
        ))}
        <div className="ml-auto flex gap-2">
          <Inp ph="⌕  Search…" w={200} icon />
          <Btn label="⇣ Export CSV" v="ghost" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_100px_80px_48px] gap-3 px-4 py-2.5 bg-[#EFEFEF] border-b border-[#E0E0E0]">
          {["Customer","Orders","Spent","Status",""].map(h => <Tx key={h} w={h.length * 5.5} h={8} />)}
        </div>
        {customers.map((c, i) => (
          <div
            key={c.name}
            onClick={() => openDrawer(c.name)}
            className={`grid grid-cols-[1fr_80px_100px_80px_48px] gap-3 px-4 py-3 items-center cursor-pointer hover:bg-white transition-colors duration-150 ${i < customers.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}
          >
            <div className="flex items-center gap-2.5">
              <Av size={32} initials={c.name.slice(0,2).toUpperCase()} />
              <div><Tx w={80} h={9} /><Tx w={52} h={6} className="mt-1" /></div>
            </div>
            <Tx w={16} h={9} className="mx-auto" />
            <Tx w={56} h={9} />
            <Tag text={c.status} v={c.status === "Active" ? "dark" : "outline"} />
            <Ico size={20} />
          </div>
        ))}
      </div>

      {/* Profile drawer */}
      <WireDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title={selected ?? "Customer Profile"} w={380}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Av size={52} initials={(selected ?? "SC").slice(0,2).toUpperCase()} />
            <div><Hd size="md" w={120} /><Tx w={160} h={7} className="mt-1" /></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[["Orders","12"],["Spent","$18,420"],["Since","Jan 2022"]].map(([k,v]) => (
              <div key={k} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3 text-center">
                <Tx w={40} h={6} className="mx-auto mb-1" /><Tx w={60} h={11} className="mx-auto" />
              </div>
            ))}
          </div>
          <Hr />
          <Tx w={120} h={9} className="mb-2" />
          <div className="space-y-2">
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center justify-between bg-[#F8F8F8] border border-[#EBEBEB] rounded-xl p-3">
                <div className="flex gap-2.5 items-center">
                  <Img w={36} h={36} className="rounded-lg" /><Tx w={120} h={8} />
                </div>
                <Tx w={48} h={9} />
              </div>
            ))}
          </div>
          <Hr />
          <div className="flex gap-2">
            <Btn label="Edit Customer" v="ghost" className="flex-1" />
            <Btn label="View Orders" v="dark" className="flex-1" onClick={() => { setDrawerOpen(false); onNavigate?.("orders") }} />
          </div>
        </div>
      </WireDrawer>

      <AnnPanel items={[
        { n: 1, text: "Filter tabs — All / Active / Inactive / VIP / New" },
        { n: 2, text: "Table row — hover highlight; click → opens profile drawer" },
        { n: 3, text: "Profile drawer — slides in from right; backdrop click to close" },
        { n: 4, text: "'View Orders' in drawer → navigates to Order Management" },
        { n: 5, text: "Export CSV — downloads current filtered view" },
      ]} />
    </AdminFrame>
  )
}

// ─── Order Management ─────────────────────────────────────────────────────────
export const WireOrders = ({ onNavigate }: WireCompProps) => {
  const [activeTab, setTab] = useState("All")
  const [panelOpen, setPanel] = useState(false)
  const [selectedOrder, setSelectOrder] = useState<string | null>(null)

  const tabs = [["All","156"],["Pending","12"],["Processing","23"],["Shipped","44"],["Delivered","72"],["Cancelled","5"]]
  const orders = [
    ["#7841","Sarah Chen","Nov 30","$1,848","Delivered"],
    ["#7840","Marcus Johnson","Nov 30","$999","Shipped"],
    ["#7839","Emma Wilson","Nov 29","$1,148","Processing"],
    ["#7837","James Brown","Nov 29","$698","Processing"],
    ["#7836","Olivia Davis","Nov 28","$549","Shipped"],
    ["#7835","Liam Garcia","Nov 27","$1,299","Pending"],
  ]

  return (
    <AdminFrame active="Orders" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={200} /><Btn label="+ Create Order" v="dark" />
      </div>

      {/* Status tabs */}
      <div className="flex gap-0.5 mb-4 bg-[#F4F4F4] border border-[#E8E8E8] rounded-xl p-1 w-fit">
        {tabs.map(([label, count]) => (
          <div
            key={label}
            onClick={() => setTab(label)}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-xl text-[10px] font-semibold cursor-pointer select-none transition-all duration-150 ${
              label === activeTab ? "bg-white shadow-sm text-[#2A2A2A]" : "text-[#888] hover:text-[#555]"
            }`}
          >
            <span>{label}</span>
            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold transition-colors duration-150 ${label === activeTab ? "bg-[#2A2A2A] text-white" : "bg-[#E0E0E0] text-[#888]"}`}>
              {count}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-3">
        <Inp ph="⌕  Order ID, customer…" w={280} icon />
        <Sel ph="Date range" w={160} />
        <Btn label="⇣ Export" v="ghost" className="ml-auto" />
      </div>

      <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[80px_1fr_100px_80px_100px_48px] gap-3 px-4 py-2.5 bg-[#EFEFEF] border-b border-[#E0E0E0]">
          {["Order ID","Customer","Date","Total","Status",""].map(h => <Tx key={h} w={h.length * 5} h={8} />)}
        </div>
        {orders.map(([id, customer, date, total, status], i) => (
          <div
            key={id}
            onClick={() => { setSelectOrder(id); setPanel(true) }}
            className={`grid grid-cols-[80px_1fr_100px_80px_100px_48px] gap-3 px-4 py-3 items-center cursor-pointer hover:bg-white transition-colors duration-150 ${i < orders.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}
          >
            <Tx w={40} h={9} />
            <div className="flex items-center gap-2.5"><Av size={28} /><Tx w={96} h={8} /></div>
            <Tx w={64} h={7} />
            <Tx w={52} h={9} />
            <Tag text={status} v={["Delivered","Shipped"].includes(status) ? "dark" : "outline"} />
            <Ico size={20} />
          </div>
        ))}
      </div>

      {/* Detail panel */}
      <WireDrawer open={panelOpen} onClose={() => setPanel(false)} title={`Order ${selectedOrder}`} w={360}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Tag text="Shipped" v="dark" />
            <Sel ph="Update status…" w={160} />
          </div>
          <Hr />
          <div className="space-y-2">
            {[1,2].map(i => (
              <div key={i} className="flex gap-3 bg-[#F8F8F8] border border-[#EBEBEB] rounded-xl p-3">
                <Img w={52} h={52} className="rounded-xl flex-shrink-0" />
                <div className="flex-1 space-y-1.5"><Tx w="70%" h={9} /><Tx w="45%" h={7} /></div>
                <Tx w={48} h={10} />
              </div>
            ))}
          </div>
          <Hr />
          {[["Shipping","123 Market St, SF CA"],["Payment","Visa •••• 4242"]].map(([title]) => (
            <div key={title} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3 space-y-1.5">
              <Tx w={60} h={8} /><TxB lines={2} short />
            </div>
          ))}
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3 space-y-2">
            {[["Subtotal","$1,848"],["Shipping","Free"],["Tax","$148"],["Total","$1,996"]].map(([k,v]) => (
              <div key={k} className="flex justify-between"><Tx w={48} h={7} /><span className="text-[9px] font-mono text-[#555]">{v}</span></div>
            ))}
          </div>
        </div>
      </WireDrawer>

      <AnnPanel items={[
        { n: 1, text: "Status tabs — click to filter; badge count updates" },
        { n: 2, text: "Table row — hover highlight; click → opens detail panel" },
        { n: 3, text: "Detail panel — slides in from right; inline status update dropdown" },
        { n: 4, text: "Status update — logs change to audit trail on select" },
      ]} />
    </AdminFrame>
  )
}

// ─── Inventory ────────────────────────────────────────────────────────────────
export const WireInventory = ({ onNavigate }: WireCompProps) => {
  const [editModal, setEditModal]     = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [editProduct, setEditProduct] = useState<string | null>(null)

  const products = [
    { name: "AirPods Pro Max",    sku:"APM-001", price:"$549",  stock:3,  status:"Low Stock" },
    { name: "MacBook Air M3",     sku:"MBA-M3",  price:"$1,299",stock:24, status:"In Stock" },
    { name: "Nintendo Switch OLED",sku:"NSW-004",price:"$349",  stock:15, status:"In Stock" },
    { name: "Sony PS5 Slim",      sku:"PS5-S",   price:"$499",  stock:0,  status:"Out of Stock" },
    { name: "Samsung Galaxy S24", sku:"SGS24",   price:"$899",  stock:8,  status:"In Stock" },
    { name: "Kindle Paperwhite",  sku:"KPW-11",  price:"$139",  stock:12, status:"Low Stock" },
  ]

  const stockPct = (stock: number) =>
    stock === 0 ? "0%" : stock <= 5 ? "10%" : stock <= 15 ? "30%" : "65%"

  return (
    <AdminFrame active="Inventory" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={180} /><Btn label="+ Add Product" v="dark" onClick={() => onNavigate?.("products")} />
      </div>

      <div className="grid grid-cols-4 gap-4 mb-5">
        {[["In Stock","42"],["Low Stock","6"],["Out of Stock","2"],["Total SKUs","50"]].map(([label, val]) => (
          <div key={label} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3.5">
            <Tx w={80} h={7} className="mb-1.5" /><Hd size="md" w={40} />
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-3">
        <Inp ph="⌕  Search product, SKU…" w={280} icon />
        <Sel ph="Category: All" w={160} /><Sel ph="Status: All" w={140} />
      </div>

      <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_80px_160px_100px_80px] gap-3 px-4 py-2.5 bg-[#EFEFEF] border-b border-[#E0E0E0]">
          {["Product","SKU","Price","Stock Level","Status","Actions"].map(h => <Tx key={h} w={h.length * 5} h={8} />)}
        </div>
        {products.map((p, i) => (
          <div key={p.sku} className={`grid grid-cols-[1fr_80px_80px_160px_100px_80px] gap-3 px-4 py-3 items-center ${i < products.length - 1 ? "border-b border-[#F0F0F0]" : ""} ${p.stock === 0 ? "bg-[#FDFDFD] opacity-60" : ""}`}>
            <div className="flex items-center gap-3">
              <Img w={36} h={36} className="rounded-lg flex-shrink-0" />
              <Tx w="65%" h={9} />
            </div>
            <Tx w={56} h={7} className="text-[9px]" />
            <Tx w={44} h={9} />
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[9px] font-mono text-[#999]">{p.stock} units</span>
                <span className="text-[9px] font-mono text-[#CCC]">max 50</span>
              </div>
              <ProgBar pct={stockPct(p.stock)} h={4} />
            </div>
            <Tag text={p.status} v={p.status === "In Stock" ? "dark" : "outline"} />
            <div className="flex gap-1">
              <div
                onClick={() => { setEditProduct(p.name); setEditModal(true) }}
                className="w-7 h-7 rounded-lg bg-[#EBEBEB] hover:bg-[#E0E0E0] flex items-center justify-center cursor-pointer transition-colors duration-150 text-[10px] font-bold text-[#888] select-none"
              >✎</div>
              <div
                onClick={() => { setEditProduct(p.name); setDeleteModal(true) }}
                className="w-7 h-7 rounded-lg bg-[#EBEBEB] hover:bg-[#FFECEC] flex items-center justify-center cursor-pointer transition-colors duration-150 text-[10px] font-bold text-[#AAA] hover:text-[#CC4444] select-none"
              >✕</div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit modal */}
      <WireModal open={editModal} onClose={() => setEditModal(false)} title={`Edit Stock — ${editProduct}`} w={400}>
        <div className="space-y-3">
          {["Current Stock","Low-stock Threshold","Reorder Point"].map(f => (
            <div key={f}><Tx w={f.length * 5.5} h={7} className="mb-1.5" /><Inp ph={f} w="100%" focused={f === "Current Stock"} /></div>
          ))}
          <div className="flex gap-3 mt-4">
            <Btn label="Cancel" v="outline" className="flex-1" onClick={() => setEditModal(false)} />
            <Btn label="Save Changes" v="dark" className="flex-1" onClick={() => setEditModal(false)} />
          </div>
        </div>
      </WireModal>

      {/* Delete confirm modal */}
      <WireModal open={deleteModal} onClose={() => setDeleteModal(false)} title="Confirm Delete" w={360}>
        <div className="space-y-3">
          <Tx w={240} h={9} />
          <div className="bg-[#FFF8F8] border border-[#FFCCCC] rounded-xl p-3"><TxB lines={2} short /></div>
          <div><Tx w={120} h={7} className="mb-1.5" /><Inp ph={`Type "${editProduct}" to confirm`} w="100%" /></div>
          <div className="flex gap-3 mt-2">
            <Btn label="Cancel" v="ghost" className="flex-1" onClick={() => setDeleteModal(false)} />
            <Btn label="Delete Product" v="dark" className="flex-1 !bg-[#CC4444] !border-[#CC4444]" onClick={() => setDeleteModal(false)} />
          </div>
        </div>
      </WireModal>

      <AnnPanel items={[
        { n: 1, text: "Stock bar — red <10%, amber 10–25%, green >25%" },
        { n: 2, text: "Edit ✎ → opens edit modal with slide-up animation" },
        { n: 3, text: "Delete ✕ → opens confirmation modal (turns red on hover)" },
        { n: 4, text: "Modals — backdrop click or × button to dismiss" },
        { n: 5, text: "Out of stock rows — visually muted (opacity 60%)" },
      ]} />
    </AdminFrame>
  )
}

// ─── Product Management ───────────────────────────────────────────────────────
export const WireProducts = ({ onNavigate }: WireCompProps) => {
  const [selectedIdx, setSelected] = useState(0)
  const [activeTab, setTab]        = useState(0)

  const productList = ["AirPods Pro Max","MacBook Air M3","Nintendo Switch OLED","Samsung Galaxy S24","Kindle Paperwhite","Sony PS5 Slim"]
  const tabs = ["General","Images","Pricing","Inventory","SEO"]

  return (
    <AdminFrame active="Products" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={220} /><Btn label="+ New Product" v="dark" />
      </div>

      <div className="flex gap-4">
        {/* Sidebar list */}
        <div className="w-[240px] flex-shrink-0">
          <Inp ph="⌕  Search products…" w="100%" className="mb-2" icon />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden divide-y divide-[#F0F0F0]">
            {productList.map((name, i) => (
              <div
                key={name}
                onClick={() => setSelected(i)}
                className={`flex items-center gap-2.5 px-3 py-2.5 cursor-pointer select-none transition-all duration-150 ${i === selectedIdx ? "bg-[#2A2A2A]" : "hover:bg-[#F4F4F4]"}`}
              >
                <Img w={32} h={32} className="rounded-lg flex-shrink-0" />
                <div className="min-w-0">
                  <Tx w="80%" h={i === selectedIdx ? 8 : 8} className={i === selectedIdx ? "!bg-[#888]" : ""} />
                  <Tx w="55%" h={6} className={`mt-1 ${i === selectedIdx ? "!bg-[#555]" : ""}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit form */}
        <div className="flex-1 bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-[#E8E8E8] px-1 pt-1 bg-white">
            {tabs.map((tab, i) => (
              <div
                key={tab}
                onClick={() => setTab(i)}
                className={`px-4 py-2.5 text-[10px] font-semibold cursor-pointer select-none transition-all duration-150 -mb-px ${
                  i === activeTab ? "border-b-2 border-[#2A2A2A] text-[#2A2A2A]" : "text-[#AAAAAA] hover:text-[#888]"
                }`}
              >{tab}</div>
            ))}
          </div>

          <div className="p-5" style={{ animation: "wFadeIn4 0.2s ease" }}>
            {activeTab === 0 && (
              <div className="space-y-4">
                <div><Tx w={72} h={7} className="mb-1.5" /><Inp ph="Product name" w="100%" /></div>
                <div><Tx w={72} h={7} className="mb-1.5" /><Pl w="100%" h={80} label="Rich-text editor" dashed /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><Tx w={56} h={7} className="mb-1.5" /><Sel ph="Category…" w="100%" /></div>
                  <div><Tx w={48} h={7} className="mb-1.5" /><Sel ph="Brand…" w="100%" /></div>
                </div>
                <div>
                  <Tx w={40} h={7} className="mb-1.5" />
                  <div className="flex flex-wrap gap-1.5 border border-[#D8D8D8] rounded-xl px-3 py-2 min-h-[40px] bg-white">
                    {["wireless","premium","noise-cancelling"].map(t => (
                      <div key={t} className="flex items-center gap-1 bg-[#EFEFEF] rounded-lg px-2 py-0.5 cursor-pointer hover:bg-[#E4E4E4] transition-colors duration-150">
                        <Tx w={t.length * 5} h={7} /><span className="text-[10px] text-[#AAAAAA] ml-1">×</span>
                      </div>
                    ))}
                    <Tx w={80} h={7} className="self-center opacity-30" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Btn label="Save Draft" v="outline" />
                  <Btn label="Publish Product" v="dark" />
                </div>
              </div>
            )}
            {activeTab === 1 && (
              <div className="space-y-3">
                <Tx w={48} h={8} className="mb-1" />
                <div className="grid grid-cols-4 gap-3">
                  <Img w="100%" h={80} className="rounded-xl col-span-2" />
                  {[1,2].map(i => <Img key={i} w="100%" h={80} className="rounded-xl" />)}
                </div>
                <Pl w="100%" h={60} label="+ Drop images here or click to upload" dashed />
              </div>
            )}
            {activeTab === 2 && (
              <div className="space-y-3">
                {[["Sale Price","$549.00"],["Compare-at Price","$649.00"],["Cost per Item","$220.00"]].map(([label, ph]) => (
                  <div key={label}><Tx w={label.length * 5.5} h={7} className="mb-1.5" /><Inp ph={ph} w="100%" /></div>
                ))}
                <div className="bg-[#F0F0F0] border border-[#E0E0E0] rounded-xl p-3 flex justify-between">
                  <Tx w={72} h={8} /><Tx w={40} h={8} />
                </div>
              </div>
            )}
            {activeTab === 3 && (
              <div className="space-y-3">
                {[["Stock Quantity","36"],["Low-stock Alert","5"],["SKU","APM-001"],["Barcode","123456789"]].map(([label, ph]) => (
                  <div key={label}><Tx w={label.length * 5.5} h={7} className="mb-1.5" /><Inp ph={ph} w="100%" /></div>
                ))}
                <Chk label="Continue selling when out of stock" />
              </div>
            )}
            {activeTab === 4 && (
              <div className="space-y-3">
                <div><Tx w={72} h={7} className="mb-1.5" /><Inp ph="AirPods Pro Max — Premium Wireless…" w="100%" /></div>
                <div><Tx w={80} h={7} className="mb-1.5" /><Inp ph="Experience the best noise-cancelling…" w="100%" /></div>
                <div><Tx w={88} h={7} className="mb-1.5" /><Inp ph="airpods, wireless, apple, headphones" w="100%" /></div>
                {/* Google preview */}
                <div className="bg-white border border-[#E4E4E4] rounded-xl p-4 space-y-1.5">
                  <Tx w={120} h={6} />
                  <Tx w={280} h={10} className="!bg-[#BBBBBB]" />
                  <TxB lines={2} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes wFadeIn4 { from{opacity:0;transform:translateY(3px)} to{opacity:1;transform:translateY(0)} }`}</style>
      <AnnPanel items={[
        { n: 1, text: "Product list — click to select; active row has dark highlight" },
        { n: 2, text: "Tab bar — click to switch; content fades with 0.2s ease" },
        { n: 3, text: "Images tab — drag-and-drop upload zone" },
        { n: 4, text: "Tags — click × to remove; type + Enter to add" },
        { n: 5, text: "SEO tab — live Google preview renders as user types" },
      ]} />
    </AdminFrame>
  )
}

// ─── Support Tickets ──────────────────────────────────────────────────────────
export const WireSupport = ({ onNavigate }: WireCompProps) => {
  const [selected, setSelected]   = useState(0)
  const [sent, setSent]           = useState(false)
  const [statusFilter, setFilter] = useState("All (5)")

  const tickets = [
    { id:"TKT-001", subj:"Order not received",   priority:"High",   status:"Open",     time:"2m ago" },
    { id:"TKT-002", subj:"Defective product",    priority:"Medium", status:"Open",     time:"1h ago" },
    { id:"TKT-003", subj:"Refund request",       priority:"Low",    status:"Open",     time:"3h ago" },
    { id:"TKT-004", subj:"Delivery question",    priority:"Low",    status:"Resolved", time:"1d ago" },
    { id:"TKT-005", subj:"Wrong item shipped",   priority:"High",   status:"Resolved", time:"2d ago" },
  ]

  const handleSend = () => {
    setSent(true)
    setTimeout(() => setSent(false), 1500)
  }

  return (
    <AdminFrame active="Support" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={220} />
        <div className="flex gap-2">
          <div className="flex gap-0.5 bg-[#F4F4F4] border border-[#E8E8E8] rounded-xl p-0.5">
            {["All (5)","Open (3)","Resolved (2)"].map(f => (
              <div
                key={f}
                onClick={() => setFilter(f)}
                className={`h-7 px-3 rounded-xl text-[9px] font-semibold cursor-pointer select-none transition-all duration-150 flex items-center ${f === statusFilter ? "bg-white shadow-sm text-[#2A2A2A]" : "text-[#888] hover:text-[#555]"}`}
              >{f}</div>
            ))}
          </div>
          <Btn label="+ New Ticket" v="dark" />
        </div>
      </div>

      <div className="flex gap-4" style={{ height: 520 }}>
        {/* Ticket list */}
        <div className="w-[280px] flex-shrink-0 flex flex-col gap-2 overflow-y-auto">
          <Inp ph="⌕  Search tickets…" w="100%" className="mb-1 flex-shrink-0" icon />
          {tickets.map((ticket, i) => (
            <div
              key={ticket.id}
              onClick={() => setSelected(i)}
              className={`border rounded-xl p-3 cursor-pointer select-none transition-all duration-200 flex-shrink-0 ${
                i === selected
                  ? "border-[#2A2A2A] bg-[#2A2A2A] shadow-md"
                  : "border-[#E8E8E8] bg-[#F8F8F8] hover:shadow-sm hover:border-[#D4D4D4]"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <Tx w={44} h={7} className={i === selected ? "!bg-[#555]" : ""} />
                <Tag text={ticket.priority} v={i === selected ? "outline" : ticket.priority === "High" ? "dark" : "default"} />
              </div>
              <Tx w="75%" h={9} className={i === selected ? "!bg-[#666]" : ""} />
              <div className="flex items-center justify-between mt-2">
                <Tag text={ticket.status} v="outline" />
                <Tx w={36} h={6} className={i === selected ? "!bg-[#444]" : ""} />
              </div>
            </div>
          ))}
        </div>

        {/* Chat panel */}
        <div className="flex-1 flex flex-col bg-[#F8F8F8] border border-[#E8E8E8] rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 border-b border-[#E8E8E8] flex items-start justify-between bg-white flex-shrink-0">
            <div className="space-y-1">
              <Hd size="md" w={220} />
              <div className="flex items-center gap-2">
                <Tag text={tickets[selected].id} v="outline" />
                <Tag text={`${tickets[selected].priority} Priority`} v={tickets[selected].priority === "High" ? "dark" : "default"} />
                <Tx w={80} h={6} />
              </div>
            </div>
            <div className="flex gap-2">
              <Btn label="Mark Resolved" v="ghost" size="sm" />
              <Btn label="Assign" v="ghost" size="sm" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Customer */}
            <div className="flex items-start gap-3">
              <Av size={32} className="flex-shrink-0" />
              <div className="max-w-[70%]">
                <div className="flex items-center gap-2 mb-1"><Tx w={80} h={7} /><Tx w={48} h={6} /></div>
                <div className="bg-white border border-[#E8E8E8] rounded-xl rounded-tl-none p-3"><TxB lines={3} /></div>
              </div>
            </div>
            {/* Agent */}
            <div className="flex items-start gap-3 flex-row-reverse">
              <Av size={32} initials="SC" className="flex-shrink-0" />
              <div className="max-w-[70%]">
                <div className="flex items-center gap-2 mb-1 flex-row-reverse"><Tx w={64} h={7} /><Tx w={48} h={6} /></div>
                <div className="bg-[#2A2A2A] rounded-xl rounded-tr-none p-3"><TxB lines={2} dark /></div>
              </div>
            </div>
            {/* Customer again */}
            <div className="flex items-start gap-3">
              <Av size={32} className="flex-shrink-0" />
              <div className="max-w-[65%]">
                <div className="flex items-center gap-2 mb-1"><Tx w={80} h={7} /><Tx w={48} h={6} /></div>
                <div className="bg-white border border-[#E8E8E8] rounded-xl rounded-tl-none p-3"><TxB lines={2} /></div>
              </div>
            </div>
            {/* Sent confirmation */}
            {sent && (
              <div className="flex items-start gap-3 flex-row-reverse" style={{ animation: "wFadeIn5 0.2s ease" }}>
                <Av size={32} initials="SC" className="flex-shrink-0" />
                <div className="max-w-[60%]">
                  <div className="bg-[#2A2A2A] rounded-xl rounded-tr-none p-3 opacity-60"><TxB lines={1} dark /></div>
                </div>
              </div>
            )}
          </div>

          {/* Reply box */}
          <div className="px-4 pb-4 pt-2 border-t border-[#E8E8E8] bg-white flex-shrink-0">
            <div className="flex gap-2 items-end">
              <Pl w="100%" h={52} label="Type reply… (Enter to send)" className="!rounded-xl flex-1" />
              <Btn label={sent ? "✓ Sent" : "Send →"} v="dark" size="lg" onClick={handleSend} />
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes wFadeIn5 { from{opacity:0;transform:translateY(4px)} to{opacity:0.6;transform:translateY(0)} }`}</style>
      <AnnPanel items={[
        { n: 1, text: "Ticket list — click to select; active card has dark fill" },
        { n: 2, text: "Filter tabs — All / Open / Resolved" },
        { n: 3, text: "Chat panel — header updates to show selected ticket metadata" },
        { n: 4, text: "Send button — previews message bubble then resets" },
        { n: 5, text: "Assign dropdown — any support agent in the team" },
      ]} />
    </AdminFrame>
  )
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export const WireAnalytics = ({ onNavigate }: WireCompProps) => {
  const [dateRange, setDateRange] = useState("Last 30 days")

  return (
    <AdminFrame active="Analytics" onNavigate={onNavigate}>
      <div className="flex items-center justify-between mb-4">
        <Hd size="md" w={180} />
        <div className="flex gap-2">
          <div className="flex gap-0.5 bg-[#F4F4F4] border border-[#E8E8E8] rounded-xl p-0.5">
            {["7d","30d","90d","1y"].map(r => (
              <div
                key={r}
                onClick={() => setDateRange(r)}
                className={`h-7 px-3 rounded-xl text-[9px] font-bold cursor-pointer select-none transition-all duration-150 flex items-center ${dateRange === r ? "bg-white shadow-sm text-[#2A2A2A]" : "text-[#888] hover:text-[#555]"}`}
              >{r}</div>
            ))}
          </div>
          <Btn label="⇣ Export Report" v="ghost" />
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {[
          ["Total Revenue","$284,592","▲ 18.3%"],
          ["Total Orders","1,847","▲ 12.1%"],
          ["Avg Order Value","$154","▼ 3.2%"],
          ["Customer LTV","$4,250","▲ 7.8%"],
        ].map(([label, value, change]) => (
          <div key={label} className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-3.5 space-y-2 hover:shadow-sm transition-shadow duration-200">
            <Tx w={96} h={7} />
            <div className="text-lg font-black text-[#2A2A2A]">{value}</div>
            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${(change as string).startsWith("▲") ? "bg-[#3A3A3A]" : "bg-[#BBBBBB]"}`} />
              <span className={`text-[9px] font-bold font-mono ${(change as string).startsWith("▲") ? "text-[#2A2A2A]" : "text-[#BBBBBB]"}`}>{change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <SectionLbl text="Revenue over time" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <Tx w={120} h={10} className="mb-3" /><Chart type="area" w="100%" h={180} />
          </div>
        </div>
        <div>
          <SectionLbl text="Customer growth" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <Tx w={140} h={10} className="mb-3" /><Chart type="line" w="100%" h={180} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <SectionLbl text="Monthly orders" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <Tx w={120} h={10} className="mb-3" /><Chart type="bar" w="100%" h={180} />
          </div>
        </div>
        <div>
          <SectionLbl text="Category split" className="mb-2" />
          <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl p-4">
            <Tx w={100} h={10} className="mb-3" />
            <div className="flex items-center gap-4">
              <Chart type="pie" w={160} h={160} />
              <div className="space-y-2">
                {["Audio","Phones","Laptops","Tablets","Wearables"].map((cat, i) => (
                  <div key={cat} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: ["#2A2A2A","#666","#999","#BBB","#DDD"][i] }} />
                    <Tx w={56} h={7} /><Tx w={28} h={7} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top products table */}
      <SectionLbl text="Top products" className="mb-2" />
      <div className="bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_100px_80px_80px] gap-3 px-4 py-2.5 bg-[#EFEFEF] border-b border-[#E0E0E0]">
          {["Product","Units","Revenue","Trend","Change"].map(h => <Tx key={h} w={h.length * 5} h={8} />)}
        </div>
        {[
          ["AirPods Pro Max","1,204","$660,996","▲","▲ 23%"],
          ["MacBook Air M3","521","$676,779","▲","▲ 15%"],
          ["Nintendo Switch","983","$342,967","▼","▼ 4%"],
          ["Samsung Galaxy S24","612","$549,588","▲","▲ 8%"],
          ["Sony PS5 Slim","380","$189,620","▲","▲ 31%"],
        ].map(([name,units,rev,dir,change],i) => (
          <div
            key={name}
            onClick={() => onNavigate?.("inventory")}
            className={`grid grid-cols-[1fr_80px_100px_80px_80px] gap-3 px-4 py-3 items-center cursor-pointer hover:bg-white transition-colors duration-150 ${i < 4 ? "border-b border-[#F0F0F0]" : ""}`}
          >
            <div className="flex items-center gap-2.5"><Img w={32} h={32} className="rounded-lg" /><Tx w="60%" h={8} /></div>
            <Tx w={40} h={8} />
            <Tx w={64} h={8} />
            <span className={`text-xs font-bold font-mono ${dir === "▲" ? "text-[#2A2A2A]" : "text-[#BBBBBB]"}`}>{dir}</span>
            <Tag text={change} v={dir === "▲" ? "dark" : "outline"} />
          </div>
        ))}
      </div>

      <AnnPanel items={[
        { n: 1, text: "Date range — click to switch; all charts update simultaneously" },
        { n: 2, text: "KPI deltas — ▲ green tint, ▼ muted; vs previous equivalent period" },
        { n: 3, text: "Top products — click row → Inventory for stock management" },
        { n: 4, text: "Export — PDF report at current date range" },
      ]} />
    </AdminFrame>
  )
}
