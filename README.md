# Tykozone

A full-featured online store built with a **Node.js** backend and a plain **HTML / CSS / JavaScript** frontend, with no external frameworks or dependencies.

## Tech Stack

| Layer | Language / Technology |
|---|---|
| Backend (server) | **Node.js** (JavaScript), using only built-in modules: `http`, `fs`, `path`, `crypto` |
| Frontend | **HTML5**, **CSS3**, **JavaScript** (Vanilla JS) |
| Data storage | **JSON** files (users, orders, products, ratings) |
| API | REST (`/api/...`) consumed via `fetch` |

## Features

- Product catalog, individual product pages, star ratings
- User registration and login with cookie-based sessions
- Shopping cart and checkout
- Card payments (built-in test mode, with optional IDBank gateway integration)
- Role-based panels:
  - **Admin** (`/admin`)
  - **Seller** (`/seller`): add and edit products, manage orders
  - **Warehouse** (`/warehouse`)
  - **Courier** (`/courier`)
- Stock tracking and automatic cancellation of unpaid orders

## Getting Started

Requires only [Node.js](https://nodejs.org).

```bash
cd "portfolio (1)/portfolio/tykozone"
node server.js
```

Then open http://localhost:3000

## Note

This is a demo project. Card payments run in test mode and no real money is charged.

