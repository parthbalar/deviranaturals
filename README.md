# Devira Naturals

**In simple words:** Devira Naturals is a complete online store for natural products — like a small Amazon/Flipkart, but for one brand. Customers can browse products, add them to a cart, create an account, place orders, and track them; the store owner gets an admin side to manage everything.

## What a customer can do

- **Browse the shop** — see all natural products with details on individual product pages
- **Buy combos** — special bundled product packs (`/combos`)
- **Use a cart** — add/remove products and see the total before ordering
- **Create an account** — sign up / sign in securely, with a personal profile
- **Manage addresses** — save delivery addresses in the profile
- **Place and track orders** — payment workflow, order management, and delivery tracking

## What the store owner can do

- **Admin panel** (`/admin`) to manage the store — products and orders — without touching code

## Why this project is interesting

This is not a landing page or a demo cart. It is a **full-stack e-commerce system**: the same website handles the customer-facing store, user accounts, the database, and the admin tools. That means one codebase covers the full journey — *see product → add to cart → log in → pay → track delivery* — plus the owner's side of running the shop.

The interface is also built to feel premium, with smooth animations (GSAP + Framer Motion) and 3D elements (Three.js / React Three Fiber), because a natural-products brand sells trust and feel, not just products.

## How it is built

| Part | Technology |
| --- | --- |
| Framework | Next.js (App Router) + React |
| Styling & motion | Tailwind CSS, GSAP, Framer Motion, Three.js |
| Database | MongoDB with Mongoose |
| Authentication | NextAuth + bcrypt password hashing |
| Backend | Next.js API routes (`app/api/`) |

## Project structure

```text
app/
├── page.js        # Home page
├── shop/          # Product listing
├── product/       # Individual product pages
├── combos/        # Bundled product packs
├── cart/          # Shopping cart
├── profile/       # User profile and addresses
├── signin/ signup/  # Authentication
├── admin/         # Store-owner admin panel
├── about/ contact/  # Brand pages
├── api/           # Backend API routes
├── models/        # MongoDB models
└── components/    # Reusable UI components
```

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. You will need MongoDB and a `.env` file with your database connection and auth secrets.

## What I built

The complete store end to end: product catalogue and pages, cart, accounts and profiles, address management, order and payment workflows, delivery tracking, and the admin side — a production-style e-commerce flow in a single Next.js application.
