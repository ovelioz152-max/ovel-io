import type { backendInterface } from "../backend";
import { OrderStatus, TimeRange, Variant_min15_min30_min60, Variant_monthly_yearly } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.fromText("aaaaa-aa");

const sampleProfile = {
  bio: "Digital creator & educator. I help people build better habits and live their best lives. 🚀",
  principal: mockPrincipal,
  displayName: "Alex Creator",
  primaryColor: "#f59e0b",
  socialLinks: {
    twitter: "https://twitter.com/alexcreator",
    instagram: "https://instagram.com/alexcreator",
    youtube: "https://youtube.com/@alexcreator",
  },
  createdAt: BigInt(1700000000000000000),
  slug: "alexcreator",
  accentColor: "#d97706",
  updatedAt: BigInt(1700000000000000000),
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=alexcreator",
  fontPairing: "space-grotesk-figtree",
};

const sampleProducts = [
  {
    id: BigInt(1),
    title: "Master Productivity: The Complete Course",
    published: true,
    createdAt: BigInt(1700000000000000000),
    creatorId: mockPrincipal,
    description: "Transform your productivity with 20+ hours of actionable video lessons. Learn time-blocking, deep work, and systems thinking.",
    productType: {
      __kind__: "Course" as const,
      Course: {
        duration: BigInt(1200),
        moduleCount: BigInt(12),
      },
    },
    updatedAt: BigInt(1700000000000000000),
    imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop",
    clickCount: BigInt(342),
    viewCount: BigInt(1240),
    price: BigInt(9700),
  },
  {
    id: BigInt(2),
    title: "Daily Habit Tracker Template",
    published: true,
    createdAt: BigInt(1700000000000000000),
    creatorId: mockPrincipal,
    description: "A beautiful Notion template to track your habits, goals, and daily routines. Instant download.",
    productType: {
      __kind__: "DigitalDownload" as const,
      DigitalDownload: {
        fileMetadata: {
          url: "https://example.com/download",
          name: "habit-tracker.zip",
          size: BigInt(2048000),
        },
      },
    },
    updatedAt: BigInt(1700000000000000000),
    imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop",
    clickCount: BigInt(189),
    viewCount: BigInt(876),
    price: BigInt(1500),
  },
  {
    id: BigInt(3),
    title: "1-on-1 Coaching Session",
    published: true,
    createdAt: BigInt(1700000000000000000),
    creatorId: mockPrincipal,
    description: "60-minute deep-dive coaching session. We'll tackle your biggest challenges and create an action plan.",
    productType: {
      __kind__: "Booking" as const,
      Booking: {
        sessionDuration: Variant_min15_min30_min60.min60,
        calendarServiceName: "Calendly",
      },
    },
    updatedAt: BigInt(1700000000000000000),
    imageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop",
    clickCount: BigInt(97),
    viewCount: BigInt(445),
    price: BigInt(15000),
  },
  {
    id: BigInt(4),
    title: "Creator Inner Circle",
    published: true,
    createdAt: BigInt(1700000000000000000),
    creatorId: mockPrincipal,
    description: "Monthly membership with exclusive content, live Q&As, community access, and member-only resources.",
    productType: {
      __kind__: "Subscription" as const,
      Subscription: {
        billingInterval: Variant_monthly_yearly.monthly,
        stripeProductId: "prod_sample123",
      },
    },
    updatedAt: BigInt(1700000000000000000),
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
    clickCount: BigInt(213),
    viewCount: BigInt(987),
    price: BigInt(2900),
  },
];

const sampleOrders = [
  {
    id: BigInt(1),
    status: OrderStatus.completed,
    buyerEmail: "buyer1@example.com",
    createdAt: BigInt(1700000000000000000),
    creatorId: mockPrincipal,
    productId: BigInt(1),
    currency: "usd",
    stripePaymentIntentId: "pi_sample1",
    amount: BigInt(9700),
  },
  {
    id: BigInt(2),
    status: OrderStatus.completed,
    buyerEmail: "buyer2@example.com",
    createdAt: BigInt(1700100000000000000),
    creatorId: mockPrincipal,
    productId: BigInt(2),
    currency: "usd",
    stripePaymentIntentId: "pi_sample2",
    amount: BigInt(1500),
  },
];

export const mockBackend: backendInterface = {
  confirmStripePayment: async () => undefined,
  createCheckoutSession: async () => JSON.stringify({ url: "https://checkout.stripe.com/mock", id: "cs_mock" }),
  createCreatorProfile: async () => sampleProfile,
  createOrder: async () => sampleOrders[0],
  createProduct: async () => sampleProducts[0],
  deleteProduct: async () => true,
  getAnalytics: async () => ({
    totalViews: BigInt(3548),
    byProduct: [
      { totalViews: BigInt(1240), productId: BigInt(1), totalClicks: BigInt(342) },
      { totalViews: BigInt(876), productId: BigInt(2), totalClicks: BigInt(189) },
      { totalViews: BigInt(445), productId: BigInt(3), totalClicks: BigInt(97) },
      { totalViews: BigInt(987), productId: BigInt(4), totalClicks: BigInt(213) },
    ],
    totalRevenue: BigInt(112400),
    totalClicks: BigInt(841),
  }),
  getCreatorBySlug: async () => sampleProfile,
  getCreatorProfile: async () => sampleProfile,
  getCreatorRevenue: async () => BigInt(112400),
  getProduct: async () => sampleProducts[0],
  getStripeSessionStatus: async () => ({
    __kind__: "completed" as const,
    completed: { response: "paid", userPrincipal: "aaaaa-aa" },
  }),
  isStripeConfigured: async () => true,
  listMyProducts: async () => sampleProducts,
  listOrdersByCreator: async () => sampleOrders,
  listProductsByCreator: async () => sampleProducts,
  recordProductClick: async () => undefined,
  recordProductView: async () => undefined,
  setStripeConfiguration: async () => undefined,
  transform: async (input) => ({ status: BigInt(200), body: new Uint8Array(), headers: [] }),
  updateCreatorProfile: async () => sampleProfile,
  updateOrderStatus: async () => sampleOrders[0],
  updateProduct: async () => sampleProducts[0],
};
