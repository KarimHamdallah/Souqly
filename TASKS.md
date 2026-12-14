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

- [ ] Show one product → `GET /products/:id` (id from `?id=` in the URL)
- [ ] Quantity input
- [ ] Buy → **confirmation dialog** (mock payment)
- [ ] Confirm → `POST /orders` `{ productId, userId, quantity, totalAmount }`
- [ ] After buying → decrease stock → `PATCH /products/:id` `{ stock: stock - quantity }`
- [ ] Seller can't buy their own product (`product.sellerId === user.id` → hide / disable Buy)
- [ ] Guest clicks Buy → go to login

## 2. My orders (User) — `html/my-orders.html` 🎨 6

- [ ] Order history → `GET /orders?userId=:id`

## 3. Add / Edit product (User) — `html/add-product.html` 🎨 8

- [ ] Form: title, description, price, stock (required) + category + image
- [ ] Image → **Base64** string
- [ ] Add → `POST /products` `{ ..., sellerId, isApproved: false }`
- [ ] Edit (stock + other fields) → `PATCH /products/:id`

## 4. My products (User) — `html/my-products.html` 🎨 7 + 9

- [ ] Seller's own products → `GET /products?sellerId=:id`
- [ ] Orders of a product → `GET /orders?productId=:id`

## 5. Admin dashboard (40%) — `html/admin.html` 🎨 10–13

- [ ] Admin user in db.json (`role: "admin"`) + login sends admin to the dashboard
- [ ] Users: view all → `GET /users`
- [ ] Ban user → `PATCH /users/:id` `{ isActive: false }`
- [ ] Products: view all → `GET /products`
- [ ] Approve / reject → `PATCH /products/:id` `{ isApproved: true | false }`
- [ ] Delete product → `DELETE /products/:id`
- [ ] Orders: view all → `GET /orders`

## 6. Navbar (needed to reach the pages above)

- [ ] Logged in → links to My orders, My products, Add product + Logout
- [ ] Logout → clear localStorage → home

## 7. Delivery

- [ ] README.md (what it is + how to run + test accounts)
- [ ] `npm run build:css` + commit `css/output.css`
- [ ] Clear commits + push to GitHub
