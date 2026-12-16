<p align="center">
  <img src="assets/images/logo.svg" alt="Souqly logo" width="110" />
</p>

<h1 align="center">Souqly</h1>

<p align="center">An online marketplace where users can buy and sell products.</p>

## About

Souqly is an ITI JavaScript project. Any user can list products and buy from other sellers, and an admin reviews the products before they appear to buyers. The backend is a mock REST API that runs on JSON Server.

## Features

**Guest**
- Browse and search approved products
- Filter by category and price, and sort by price

**User**
- Register and login
- Buy products with a checkout confirmation (mock payment)
- See order history
- Add and edit products, with image upload
- See the orders of each product

**Admin**
- View all users, and ban or unban them
- Approve, reject or delete products
- View all orders

## Built with

- HTML, Tailwind CSS
- JavaScript (ES6 modules, fetch)
- JSON Server, JSON Server Auth

## How to run

1. Install the packages (first time only):

```
npm install
```

2. Start the backend on `http://localhost:3000`:

```
npm run server
```

3. Open `index.html` with the **Live Server** extension in VS Code.

## Test account

| Role | Email | Password |
|---|---|---|
| Admin | admin@souqly.com | Souqly4867 |

To try the user features, create a new account from the Register page.
