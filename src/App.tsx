import { useState } from "react"
import WireframeViewer from "./wireframes/WireframeViewer"
import CustomerNav from "./components/customer/CustomerNav"
import LandingPage from "./components/customer/LandingPage"
import AuthPages from "./components/customer/AuthPages"
import ProductCatalog from "./components/customer/ProductCatalog"
import ProductDetails from "./components/customer/ProductDetails"
import Cart from "./components/customer/Cart"
import Checkout from "./components/customer/Checkout"
import OrderHistory from "./components/customer/OrderHistory"
import UserProfile from "./components/customer/UserProfile"
import AdminLayout from "./components/admin/AdminLayout"
import Dashboard from "./components/admin/Dashboard"
import Customers from "./components/admin/Customers"
import Orders from "./components/admin/Orders"
import Inventory from "./components/admin/Inventory"
import Products from "./components/admin/Products"
import Support from "./components/admin/Support"
import Analytics from "./components/admin/Analytics"

type View = "customer" | "admin" | "wireframes"
type CustomerPage = "landing" | "login" | "register" | "catalog" | "product-detail" | "cart" | "checkout" | "order-history" | "profile"
type AdminPage = "dashboard" | "customers" | "orders" | "inventory" | "products" | "support" | "analytics"

interface CartItem { id: string; productId: string; qty: number }

export default function App() {
  const [view, setView] = useState<View>("customer")
  const [customerPage, setCustomerPage] = useState<CustomerPage>("landing")
  const [adminPage, setAdminPage] = useState<AdminPage>("dashboard")
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId)
      if (existing) return prev.map(i => i.productId === productId ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { id: Date.now().toString(), productId, qty: 1 }]
    })
  }

  const navigateCustomer = (page: string) => {
    if (page === "admin") { setView("admin"); return }
    setCustomerPage(page as CustomerPage)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const navigateAdmin = (page: string) => {
    setAdminPage(page as AdminPage)
  }

  // View switcher floating button
  const ViewSwitcher = () => (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 items-end">
      <button
        onClick={() => setView(v => v === "customer" ? "admin" : "customer")}
        className="flex items-center gap-2 h-10 px-4 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-2xl shadow-lg shadow-indigo-500/30 transition-all hover:scale-105"
      >
        {view === "customer" ? "⚙️ Admin CRM" : "🛍️ Storefront"}
      </button>
      <button
        onClick={() => setView("wireframes")}
        className="flex items-center gap-2 h-9 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-xl border border-zinc-600 transition-all hover:scale-105"
      >
        □ Wireframes
      </button>
    </div>
  )

  if (view === "wireframes") {
    return <WireframeViewer onExit={() => setView("customer")} />
  }

  if (view === "admin") {
    return (
      <>
        <AdminLayout currentPage={adminPage} onNavigate={navigateAdmin} onSwitchToCustomer={() => setView("customer")}>
          {adminPage === "dashboard" && <Dashboard onNavigate={navigateAdmin} />}
          {adminPage === "customers" && <Customers />}
          {adminPage === "orders" && <Orders />}
          {adminPage === "inventory" && <Inventory />}
          {adminPage === "products" && <Products />}
          {adminPage === "support" && <Support />}
          {adminPage === "analytics" && <Analytics />}
        </AdminLayout>
        <ViewSwitcher />
      </>
    )
  }

  // Customer view — auth pages have no nav
  if (customerPage === "login" || customerPage === "register") {
    return (
      <>
        <AuthPages mode={customerPage as "login" | "register"} onNavigate={navigateCustomer} />
        <ViewSwitcher />
      </>
    )
  }

  return (
    <>
      <CustomerNav onNavigate={navigateCustomer} currentPage={customerPage} cartCount={cartItems.reduce((s, i) => s + i.qty, 0)} />

      {customerPage === "landing" && <LandingPage onNavigate={navigateCustomer} onAddToCart={addToCart} />}
      {customerPage === "catalog" && <ProductCatalog onNavigate={navigateCustomer} onAddToCart={addToCart} />}
      {customerPage === "product-detail" && <ProductDetails onNavigate={navigateCustomer} onAddToCart={addToCart} />}
      {customerPage === "cart" && <Cart onNavigate={navigateCustomer} cartItems={cartItems} />}
      {customerPage === "checkout" && <Checkout onNavigate={navigateCustomer} />}
      {customerPage === "order-history" && <OrderHistory onNavigate={navigateCustomer} />}
      {customerPage === "profile" && <UserProfile onNavigate={navigateCustomer} />}

      <ViewSwitcher />
    </>
  )
}
