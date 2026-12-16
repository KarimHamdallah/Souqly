# Souqly — Tasks Checklist

Deadline: **17 Dec 2026**. Only what the task PDF asks for. Finish a piece → check it → commit.
Grades: Admin 40% · Registered User 55% · Guest 5%.
Design reference: Stitch project "Duplicate of Souqly Marketplace Web App" (🎨 = screen number).

---

## Done ✅

- [x] Register → `POST /users` (json-server-auth)
- [x] Login → `POST /login` + banned user can't log in
- [x] Guest: browse approved products → `GET /products?isApproved=true`
- [x] Guest: search → `GET /products?q=...`
- [x] User: browse and filter → `GET /products?category=...&_sort=price`

---

## 1. Product details + Buy (User) — `html/product.html` 🎨 2 + 5

- [x] Show one product → `GET /products/:id` (id from `?id=` in the URL)
- [x] Quantity input
- [x] Buy → **confirmation dialog** (mock payment)
- [x] Confirm → `POST /orders` `{ productId, userId, quantity, totalAmount }`
- [x] After buying → decrease stock → `PATCH /products/:id` `{ stock: stock - quantity }`
- [x] Seller can't buy their own product (`product.sellerId === user.id` → hide / disable Buy)
- [x] Guest clicks Buy → go to login
- [x] Seller name on the home cards → one `GET /users`

---

# Remaining — in order, one piece at a time

## 2. Navbar

- [x] 2.1 Home: logged in → name menu (My orders, My products, Sell a product) + Logout
- [x] 2.2 Same navbar on `html/product.html` (links and logout must work from inside `html/`)

## 3. My orders — `html/my-orders.html` 🎨 6

- [x] 3.1 Order history → `GET /orders?userId=:id`

## 4. Add / Edit product — `html/add-product.html` 🎨 8

- [x] 4.1 Form: title, description, price, stock (required) + category + image
- [x] 4.2 Image → **Base64** string + preview
- [x] 4.3 Add → `POST /products` `{ ..., sellerId, isApproved: false }`
- [x] 4.4 Edit (stock + other fields) → `PATCH /products/:id`

## 5. My products — `html/my-products.html` 🎨 7 + 9

- [x] 5.1 Seller's own products → `GET /products?sellerId=:id` (Approved / Pending)
- [x] 5.2 Edit button → opens the form from 4.4
- [x] 5.3 Orders of a product (`html/product-orders.html`) → `GET /orders?productId=:id`

## 6. Admin dashboard (40%) — `html/admin.html` 🎨 10–13

- [x] 6.1 Admin account (`role: "admin"` in db.json)
- [x] 6.2 Login sends the admin to the dashboard + only an admin can open it
- [x] 6.3 Page layout: sidebar with Users / Products / Orders
- [x] 6.4 Users: view all → `GET /users`
- [x] 6.5 Users: ban → `PATCH /users/:id` `{ isActive: false }`
- [x] 6.6 Products: view all → `GET /products`
- [x] 6.7 Products: approve / reject → `PATCH /products/:id` `{ isApproved: true | false }`
- [x] 6.8 Products: delete → `DELETE /products/:id`
- [x] 6.9 Orders: view all → `GET /orders`

## 7. Delivery

- [ ] 7.1 Try every flow as Guest, User and Admin
- [ ] 7.2 README.md (what it is + how to run + test accounts)
- [ ] 7.3 `npm run build:css` + commit `css/output.css`
- [ ] 7.4 Clear commits + push to GitHub
