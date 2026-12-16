// ================= Backend address (json-server) =================

const API_URL = "http://localhost:3000";

// ================= Register: POST /users =================

export function addUser(name, email, password)
{
  return fetch(`${API_URL}/users`,
    {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      password,
      role: "user",
      isActive: true
    })
  }).then(function(response)
  {
    if(!response.ok)
      {
         const error = new Error(`Failed to add user: ${response.status}`);
         error.status = response.status;
         throw error;
      }
    return response.json();
  });
}

// ================= Login: POST /login → { accessToken, user } =================

export function loginUser(email, password)
{
  return fetch(`${API_URL}/login`,
    {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      password
    })
  }).then(function(response)
  {
    if(!response.ok)
      {
         const error = new Error(`Failed to login: ${response.status}`);
         error.status = response.status;
         throw error;
      }
    return response.json();
  });
}

// ================= Get all users: GET /users =================

export function getUsers()
{
  return fetch(`${API_URL}/users`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get users: ${response.status}`);

    return response.json();
  });
}

// ================= Get one user: GET /users/:id =================

export function getUser(id)
{
  return fetch(`${API_URL}/users/${id}`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get user: ${response.status}`);

    return response.json();
  });
}

// ================= Home products: approved only, filtered by the backend =================

export function getProducts(filters = {})
{
  const params = new URLSearchParams();
  params.append("isApproved", "true");

  // ================= q = search text, price_gte = min price, price_lte = max price =================
  if (filters.category) params.append("category", filters.category);
  if (filters.search)   params.append("q", filters.search);
  if (filters.minPrice) params.append("price_gte", filters.minPrice);
  if (filters.maxPrice) params.append("price_lte", filters.maxPrice);

  // ================= _sort = sort by which field, _order = asc or desc =================
  if (filters.order)
  {
    params.append("_sort", "price");
    params.append("_order", filters.order);
  }

  return fetch(`${API_URL}/products?${params}`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get products: ${response.status}`);

    return response.json();
  });
}

// ================= Get one product: GET /products/:id =================

export function getProduct(id)
{
  return fetch(`${API_URL}/products/${id}`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get product: ${response.status}`);

    return response.json();
  });
}

// ================= My products: all products of one seller, newest first =================

export function getSellerProducts(sellerId)
{
  return fetch(`${API_URL}/products?sellerId=${sellerId}&_sort=id&_order=desc`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get seller products: ${response.status}`);

    return response.json();
  });
}

// ================= Add a product: POST /products =================

export function addProduct(product)
{
  return fetch(`${API_URL}/products`,
    {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  }).then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to add product: ${response.status}`);

    return response.json();
  });
}

// ================= Edit a product: PATCH sends only the changed fields =================

export function updateProduct(id, changes)
{
  return fetch(`${API_URL}/products/${id}`,
    {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes)
  }).then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to update product: ${response.status}`);

    return response.json();
  });
}

// ================= Place an order: POST /orders =================

export function addOrder(order)
{
  return fetch(`${API_URL}/orders`,
    {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  }).then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to add order: ${response.status}`);

    return response.json();
  });
}

// ================= Admin: ban or unban a user (PATCH isActive) =================

export function updateUser(id, changes)
{
  return fetch(`${API_URL}/users/${id}`,
    {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes)
  }).then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to update user: ${response.status}`);

    return response.json();
  });
}

// ================= Admin: all products, or only approved / pending =================

export function getAllProducts(isApproved)
{
  const params = new URLSearchParams({ _sort: "id", _order: "desc" });
  if (isApproved) params.append("isApproved", isApproved);

  return fetch(`${API_URL}/products?${params}`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get all products: ${response.status}`);

    return response.json();
  });
}

// ================= Admin: delete a product (json-server deletes its orders too) =================

export function deleteProduct(id)
{
  return fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to delete product: ${response.status}`);

    return response.json();
  });
}

// ================= Admin: all orders, each with its product and buyer (_expand) =================

export function getAllOrders()
{
  return fetch(`${API_URL}/orders?_expand=product&_expand=user&_sort=id&_order=desc`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get all orders: ${response.status}`);

    return response.json();
  });
}

// ================= Seller: orders of one product, each with its buyer (_expand=user) =================

export function getProductOrders(productId)
{
  return fetch(`${API_URL}/orders?productId=${productId}&_expand=user&_sort=id&_order=desc`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get product orders: ${response.status}`);

    return response.json();
  });
}

// ================= Buyer: my orders, each with its product (_expand=product) =================

export function getUserOrders(userId)
{
  return fetch(`${API_URL}/orders?userId=${userId}&_expand=product&_sort=id&_order=desc`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get orders: ${response.status}`);

    return response.json();
  });
}
