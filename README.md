# SolidShop

**A tiny shop that teaches SOLID — and actually works.**

Place real orders, see order history (saved in your browser), download receipts — built on clean SOLID architecture.

## What makes it valuable

- **Real checkout** — add items, pick payment & discount, place orders
- **Order history** — persisted in `localStorage`
- **Receipt download** — export as `.txt`
- **SOLID underneath** — same code you'd use in a real app

## Run

```bash
npm install
npm run dev    # UI
npm start      # CLI
```

## Structure

```
src/
├── srp/ ocp/ lsp/ isp/ dip/   ← SOLID principles
├── shop.ts                    ← real Shop class (uses all of the above)
├── demo.ts                    ← principle demos
└── index.ts
frontend/main.ts               ← checkout UI + SOLID cards
```
