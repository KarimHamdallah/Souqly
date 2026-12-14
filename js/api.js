const API_URL = "http://localhost:3000";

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

// filters = { category, search, minPrice, maxPrice, order } (all optional)
export function getProducts(filters = {})
{
  // URLSearchParams builds the "a=1&b=2" part of the URL for us
  const params = new URLSearchParams();
  params.append("isApproved", "true");

  if (filters.category) params.append("category", filters.category);  // category=fashion
  if (filters.search)   params.append("q", filters.search);             // q=bag (full-text search)
  if (filters.minPrice) params.append("price_gte", filters.minPrice);   // price >= minPrice
  if (filters.maxPrice) params.append("price_lte", filters.maxPrice);   // price <= maxPrice
  if (filters.order)
  {
    params.append("_sort", "price");       // sort by price
    params.append("_order", filters.order); // "asc" or "desc"
  }

  return fetch(`${API_URL}/products?${params}`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get products: ${response.status}`);

    return response.json();
  });
}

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

// changes = only the fields to update, e.g. { stock: 10 }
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

// order = { productId, userId, quantity, totalAmount }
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
