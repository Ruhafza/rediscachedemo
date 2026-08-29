# Redis + Express + Axios Cache Demo

This project demonstrates how to use **Redis** as a caching layer in a Node.js + Express application.  
It fetches data from the FreeToGame API, stores it in Redis, and serves cached results on subsequent requests.

---

## 🚀 How It Works
1. Client requests `/games`.
2. Middleware checks Redis for cached data.
3. If found → return cached data.
4. If not found → fetch from FreeToGame API using Axios.
5. Store result in Redis with 1‑hour expiry (`EX 3600`).
6. Return fresh data to client.

---

## 📦 Installation
```bash
git clone <your-repo-url>
cd redis-tutorial
npm install
