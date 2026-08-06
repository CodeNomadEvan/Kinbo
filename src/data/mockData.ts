export interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  stock: number
  image: string
  images: string[]
  description: string
  colors: string[]
  tags: string[]
  isTrending?: boolean
  isBestSeller?: boolean
  isFlashSale?: boolean
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  totalSpent: number
  orderCount: number
  status: "active" | "inactive" | "vip"
  location: string
  joinDate: string
  lastOrder: string
}

export interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  items: { productId: string; name: string; qty: number; price: number; image: string }[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  date: string
  shippingAddress: string
  paymentMethod: string
}

export interface Ticket {
  id: string
  subject: string
  customer: string
  email: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "open" | "in-progress" | "resolved" | "closed"
  date: string
  messages: { sender: string; text: string; time: string; isAdmin: boolean }[]
}

export const products: Product[] = [
  {
    id: "p1",
    name: "AirPods Pro Max",
    brand: "Apple",
    category: "Audio",
    price: 549,
    originalPrice: 649,
    rating: 4.9,
    reviewCount: 2847,
    stock: 45,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Immersive high-fidelity audio with industry-leading Active Noise Cancellation. Computational audio with dynamic head tracking. Apple-designed H2 chip.",
    colors: ["Space Gray", "Silver", "Sky Blue", "Pink", "Midnight"],
    tags: ["wireless", "noise-cancelling", "premium"],
    isBestSeller: true,
    isFlashSale: true,
  },
  {
    id: "p2",
    name: "iPhone 15 Pro",
    brand: "Apple",
    category: "Phones",
    price: 999,
    rating: 4.8,
    reviewCount: 5621,
    stock: 78,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop&auto=format",
    ],
    description: "iPhone 15 Pro. Titanium. So strong. So light. So Pro. A17 Pro chip. Action button. Versatile titanium design.",
    colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
    tags: ["5g", "pro-camera", "titanium"],
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: "p3",
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    price: 1299,
    rating: 4.9,
    reviewCount: 3104,
    stock: 32,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop&auto=format",
    ],
    description: "MacBook Air with the powerful M3 chip, 18-hour battery, and a stunning Liquid Retina display. The world's best consumer laptop.",
    colors: ["Midnight", "Starlight", "Space Gray", "Silver"],
    tags: ["m3-chip", "18hr-battery", "retina"],
    isBestSeller: true,
  },
  {
    id: "p4",
    name: "iPad Pro 12.9\"",
    brand: "Apple",
    category: "Tablets",
    price: 1099,
    originalPrice: 1199,
    rating: 4.7,
    reviewCount: 1893,
    stock: 24,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=800&fit=crop&auto=format",
    ],
    description: "The ultimate iPad experience. Supercharged by M2. Breakthrough Ultra Retina XDR display with ProMotion. Apple Pencil hover.",
    colors: ["Space Gray", "Silver"],
    tags: ["m2-chip", "ultra-retina", "pro"],
    isTrending: true,
    isFlashSale: true,
  },
  {
    id: "p5",
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    category: "Wearables",
    price: 799,
    rating: 4.8,
    reviewCount: 1247,
    stock: 56,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Built for the apex adventurer. Precision dual-frequency GPS. Up to 60 hours of battery. Brightest Apple Watch ever.",
    colors: ["Natural Titanium", "Black Titanium"],
    tags: ["gps", "60hr-battery", "titanium"],
    isTrending: true,
  },
  {
    id: "p6",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Audio",
    price: 349,
    originalPrice: 399,
    rating: 4.7,
    reviewCount: 4215,
    stock: 89,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Industry-leading noise canceling with two processors and eight microphones. 30-hour battery. Premium sound quality.",
    colors: ["Black", "Silver", "Midnight Blue"],
    tags: ["noise-cancelling", "30hr-battery", "premium"],
    isFlashSale: true,
  },
  {
    id: "p7",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Phones",
    price: 1199,
    rating: 4.6,
    reviewCount: 2890,
    stock: 41,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Galaxy AI is here. 200MP ProVisual Camera. Built-in S Pen. Titanium frame. 50x Space Zoom. Galaxy AI transforms everything.",
    colors: ["Titanium Black", "Titanium Gray", "Titanium Violet", "Titanium Yellow"],
    tags: ["galaxy-ai", "s-pen", "200mp"],
    isTrending: true,
  },
  {
    id: "p8",
    name: "Dell XPS 15",
    brand: "Dell",
    category: "Laptops",
    price: 1599,
    rating: 4.5,
    reviewCount: 876,
    stock: 18,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop&auto=format",
    ],
    description: "15.6\" 4K OLED display. Intel Core i9. NVIDIA GeForce RTX 4070. 64GB RAM. Thin and light powerhouse.",
    colors: ["Platinum Silver", "Frost White"],
    tags: ["4k-oled", "rtx4070", "i9"],
  },
  {
    id: "p9",
    name: "Nintendo Switch OLED",
    brand: "Nintendo",
    category: "Gaming",
    price: 349,
    rating: 4.7,
    reviewCount: 7423,
    stock: 120,
    image: "https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=800&h=800&fit=crop&auto=format",
    ],
    description: "Vibrant 7-inch OLED screen. Enhanced audio. Wide adjustable stand. 64GB internal storage. Play at home or on the go.",
    colors: ["White", "Neon Red/Blue"],
    tags: ["portable", "oled", "family-friendly"],
    isBestSeller: true,
  },
  {
    id: "p10",
    name: "Kindle Paperwhite",
    brand: "Amazon",
    category: "E-readers",
    price: 139,
    originalPrice: 159,
    rating: 4.6,
    reviewCount: 12048,
    stock: 200,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=800&fit=crop&auto=format",
    ],
    description: "6.8\" display with adjustable warm light. Waterproof design. Weeks-long battery life. 16GB storage. Ultra-thin and light.",
    colors: ["Black", "Denim", "Agave"],
    tags: ["waterproof", "e-ink", "long-battery"],
    isFlashSale: true,
  },
]

export const customers: Customer[] = [
  { id: "c1", name: "Sarah Chen", email: "sarah.chen@email.com", phone: "+1 (555) 0101", avatar: "SC", totalSpent: 4250, orderCount: 12, status: "vip", location: "San Francisco, CA", joinDate: "Jan 12, 2023", lastOrder: "Nov 28, 2024" },
  { id: "c2", name: "Marcus Johnson", email: "m.johnson@email.com", phone: "+1 (555) 0202", avatar: "MJ", totalSpent: 2100, orderCount: 7, status: "active", location: "Austin, TX", joinDate: "Mar 5, 2023", lastOrder: "Nov 25, 2024" },
  { id: "c3", name: "Emma Williams", email: "emma.w@email.com", phone: "+1 (555) 0303", avatar: "EW", totalSpent: 8750, orderCount: 24, status: "vip", location: "New York, NY", joinDate: "Nov 1, 2022", lastOrder: "Nov 30, 2024" },
  { id: "c4", name: "James Brown", email: "james.b@email.com", phone: "+1 (555) 0404", avatar: "JB", totalSpent: 1250, orderCount: 4, status: "active", location: "Chicago, IL", joinDate: "Jun 18, 2023", lastOrder: "Oct 14, 2024" },
  { id: "c5", name: "Olivia Davis", email: "olivia.d@email.com", phone: "+1 (555) 0505", avatar: "OD", totalSpent: 3400, orderCount: 9, status: "active", location: "Seattle, WA", joinDate: "Feb 22, 2023", lastOrder: "Nov 18, 2024" },
  { id: "c6", name: "Noah Wilson", email: "noah.w@email.com", phone: "+1 (555) 0606", avatar: "NW", totalSpent: 6100, orderCount: 18, status: "vip", location: "Los Angeles, CA", joinDate: "Sep 30, 2022", lastOrder: "Nov 29, 2024" },
  { id: "c7", name: "Sophia Martinez", email: "s.martinez@email.com", phone: "+1 (555) 0707", avatar: "SM", totalSpent: 5300, orderCount: 15, status: "vip", location: "Miami, FL", joinDate: "Apr 7, 2023", lastOrder: "Nov 27, 2024" },
  { id: "c8", name: "Ethan Anderson", email: "e.anderson@email.com", phone: "+1 (555) 0808", avatar: "EA", totalSpent: 2800, orderCount: 8, status: "inactive", location: "Denver, CO", joinDate: "Jul 14, 2023", lastOrder: "Sep 3, 2024" },
]

export const orders: Order[] = [
  { id: "ORD-7841", customerId: "c3", customerName: "Emma Williams", customerEmail: "emma.w@email.com", items: [{ productId: "p3", name: "MacBook Air M3", qty: 1, price: 1299, image: products[2].image }, { productId: "p1", name: "AirPods Pro Max", qty: 1, price: 549, image: products[0].image }], total: 1848, status: "delivered", date: "Nov 30, 2024", shippingAddress: "123 Broadway, New York, NY 10001", paymentMethod: "Visa •••• 4242" },
  { id: "ORD-7840", customerId: "c1", customerName: "Sarah Chen", customerEmail: "sarah.chen@email.com", items: [{ productId: "p2", name: "iPhone 15 Pro", qty: 1, price: 999, image: products[1].image }], total: 999, status: "shipped", date: "Nov 29, 2024", shippingAddress: "456 Market St, San Francisco, CA 94105", paymentMethod: "Mastercard •••• 8891" },
  { id: "ORD-7839", customerId: "c6", customerName: "Noah Wilson", customerEmail: "noah.w@email.com", items: [{ productId: "p5", name: "Apple Watch Ultra 2", qty: 1, price: 799, image: products[4].image }, { productId: "p6", name: "Sony WH-1000XM5", qty: 1, price: 349, image: products[5].image }], total: 1148, status: "processing", date: "Nov 29, 2024", shippingAddress: "789 Sunset Blvd, Los Angeles, CA 90028", paymentMethod: "Amex •••• 3721" },
  { id: "ORD-7838", customerId: "c7", customerName: "Sophia Martinez", customerEmail: "s.martinez@email.com", items: [{ productId: "p7", name: "Samsung Galaxy S24 Ultra", qty: 1, price: 1199, image: products[6].image }], total: 1199, status: "pending", date: "Nov 28, 2024", shippingAddress: "321 Ocean Dr, Miami, FL 33139", paymentMethod: "Visa •••• 5530" },
  { id: "ORD-7837", customerId: "c2", customerName: "Marcus Johnson", customerEmail: "m.johnson@email.com", items: [{ productId: "p9", name: "Nintendo Switch OLED", qty: 2, price: 349, image: products[8].image }], total: 698, status: "delivered", date: "Nov 27, 2024", shippingAddress: "654 Lamar Blvd, Austin, TX 78703", paymentMethod: "PayPal" },
  { id: "ORD-7836", customerId: "c5", customerName: "Olivia Davis", customerEmail: "olivia.d@email.com", items: [{ productId: "p4", name: "iPad Pro 12.9\"", qty: 1, price: 1099, image: products[3].image }], total: 1099, status: "shipped", date: "Nov 26, 2024", shippingAddress: "987 Pike St, Seattle, WA 98101", paymentMethod: "Visa •••• 1234" },
  { id: "ORD-7835", customerId: "c4", customerName: "James Brown", customerEmail: "james.b@email.com", items: [{ productId: "p10", name: "Kindle Paperwhite", qty: 1, price: 139, image: products[9].image }], total: 139, status: "cancelled", date: "Nov 25, 2024", shippingAddress: "147 Michigan Ave, Chicago, IL 60601", paymentMethod: "Mastercard •••• 7788" },
  { id: "ORD-7834", customerId: "c8", customerName: "Ethan Anderson", customerEmail: "e.anderson@email.com", items: [{ productId: "p8", name: "Dell XPS 15", qty: 1, price: 1599, image: products[7].image }], total: 1599, status: "delivered", date: "Nov 24, 2024", shippingAddress: "258 16th St, Denver, CO 80202", paymentMethod: "Visa •••• 9901" },
]

export const tickets: Ticket[] = [
  { id: "TKT-1204", subject: "MacBook Air M3 - Screen flickering issue", customer: "Emma Williams", email: "emma.w@email.com", priority: "high", status: "in-progress", date: "Nov 30, 2024", messages: [{ sender: "Emma Williams", text: "Hi, I received my MacBook Air M3 yesterday but the screen keeps flickering when running external displays. This is very frustrating.", time: "10:23 AM", isAdmin: false }, { sender: "Support Agent", text: "Hi Emma, I'm sorry to hear about this. This could be related to a display driver issue. Let me help you resolve this. Could you please go to System Settings > Displays and share a screenshot of your current settings?", time: "10:45 AM", isAdmin: true }, { sender: "Emma Williams", text: "Sure, here it is. The flickering happens every 30 seconds or so.", time: "11:02 AM", isAdmin: false }] },
  { id: "TKT-1203", subject: "Wrong item delivered - Order ORD-7837", customer: "Marcus Johnson", email: "m.johnson@email.com", priority: "urgent", status: "open", date: "Nov 29, 2024", messages: [{ sender: "Marcus Johnson", text: "I ordered 2x Nintendo Switch OLED but received only 1 unit and a random accessory I didn't order. Please resolve ASAP.", time: "3:15 PM", isAdmin: false }] },
  { id: "TKT-1202", subject: "Refund request for cancelled order", customer: "James Brown", email: "james.b@email.com", priority: "medium", status: "resolved", date: "Nov 25, 2024", messages: [{ sender: "James Brown", text: "I cancelled my order ORD-7835 but haven't received my refund yet. It's been 3 days.", time: "9:00 AM", isAdmin: false }, { sender: "Support Agent", text: "Hi James, I can confirm the refund has been processed. It typically takes 5-7 business days to appear on your statement. You should see it by Dec 2nd.", time: "9:30 AM", isAdmin: true }, { sender: "James Brown", text: "Thank you for clarifying!", time: "9:45 AM", isAdmin: false }] },
  { id: "TKT-1201", subject: "Apple Watch Ultra 2 not syncing with iPhone", customer: "Noah Wilson", email: "noah.w@email.com", priority: "medium", status: "open", date: "Nov 28, 2024", messages: [{ sender: "Noah Wilson", text: "My new Apple Watch Ultra 2 won't pair with my iPhone 15 Pro. I've tried restarting both devices multiple times.", time: "2:20 PM", isAdmin: false }] },
  { id: "TKT-1200", subject: "Request for bulk order discount", customer: "Sophia Martinez", email: "s.martinez@email.com", priority: "low", status: "closed", date: "Nov 27, 2024", messages: [{ sender: "Sophia Martinez", text: "We're looking to purchase 20+ units for our business. Do you offer any corporate discounts?", time: "11:15 AM", isAdmin: false }, { sender: "Support Agent", text: "Hi Sophia! We'd love to help with that. For orders of 20+ units, we offer 15% discount. I'll connect you with our sales team.", time: "11:45 AM", isAdmin: true }] },
]

export const revenueData = [
  { month: "Jan", revenue: 52000, orders: 312, customers: 1200 },
  { month: "Feb", revenue: 68000, orders: 408, customers: 1850 },
  { month: "Mar", revenue: 61000, orders: 366, customers: 2400 },
  { month: "Apr", revenue: 79000, orders: 474, customers: 3100 },
  { month: "May", revenue: 95000, orders: 570, customers: 3800 },
  { month: "Jun", revenue: 112000, orders: 672, customers: 4600 },
  { month: "Jul", revenue: 103000, orders: 618, customers: 5200 },
  { month: "Aug", revenue: 128000, orders: 768, customers: 5900 },
  { month: "Sep", revenue: 115000, orders: 690, customers: 6700 },
  { month: "Oct", revenue: 142000, orders: 852, customers: 7400 },
  { month: "Nov", revenue: 189000, orders: 1134, customers: 8200 },
  { month: "Dec", revenue: 167000, orders: 1002, customers: 9100 },
]

export const dailyOrders = [
  { day: "Mon", orders: 145 },
  { day: "Tue", orders: 132 },
  { day: "Wed", orders: 178 },
  { day: "Thu", orders: 162 },
  { day: "Fri", orders: 198 },
  { day: "Sat", orders: 245 },
  { day: "Sun", orders: 189 },
]

export const categoryData = [
  { name: "Electronics", value: 45, color: "#6366f1" },
  { name: "Audio", value: 20, color: "#8b5cf6" },
  { name: "Phones", value: 15, color: "#06b6d4" },
  { name: "Laptops", value: 12, color: "#22c55e" },
  { name: "Others", value: 8, color: "#f59e0b" },
]

export const topProducts = [
  { rank: 1, name: "MacBook Air M3", revenue: 142890, units: 110, change: 12.4 },
  { rank: 2, name: "iPhone 15 Pro", revenue: 138861, units: 139, change: 8.1 },
  { rank: 3, name: "Samsung Galaxy S24 Ultra", revenue: 119920, units: 100, change: -2.3 },
  { rank: 4, name: "Apple Watch Ultra 2", revenue: 111721, units: 140, change: 15.7 },
  { rank: 5, name: "AirPods Pro Max", revenue: 98295, units: 179, change: 6.8 },
]
