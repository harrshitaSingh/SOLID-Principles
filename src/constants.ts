export const PROJECT = {
  name: "SolidShop",
  tagline: "A tiny shop that teaches SOLID and actually works",
  description:
    "Place real orders, track history in your browser, and download receipts all built with clean SOLID architecture underneath.",
} as const;

export const PRINCIPLES = [
  { key: "s", letter: "S", slug: "srp", wide: false, title: "Single Responsibility", summary: "Each class has one job." },
  { key: "o", letter: "O", slug: "ocp", wide: false, title: "Open/Closed", summary: "Extend discounts without changing the calculator." },
  { key: "l", letter: "L", slug: "lsp", wide: false, title: "Liskov Substitution", summary: "Payment types are interchangeable." },
  { key: "i", letter: "I", slug: "isp", wide: false, title: "Interface Segregation", summary: "Small, focused interfaces." },
  { key: "d", letter: "D", slug: "dip", wide: true, title: "Dependency Inversion", summary: "OrderService uses injected abstractions." },
] as const;

export type PrincipleKey = (typeof PRINCIPLES)[number]["key"];
export type DiscountOption = "none" | "percent" | "fixed";
export type PaymentOption = "card" | "paypal";

export const DISCOUNT_OPTIONS = [
  { value: "none" as const, label: "No discount" },
  { value: "percent" as const, label: "10% off" },
  { value: "fixed" as const, label: "$5 off" },
];

export const PAYMENT_OPTIONS = [
  { value: "card" as const, label: "Credit card" },
  { value: "paypal" as const, label: "PayPal" },
];

export const SAMPLE_ORDER = {
  customerId: "cust-42",
  items: [
    { name: "Notebook", price: 12.99 },
    { name: "Pen", price: 2.5 },
  ],
};
