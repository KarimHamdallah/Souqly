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

export function getProducts()
{
  return fetch(`${API_URL}/products?isApproved=true`)
  .then(function(response)
  {
    if(!response.ok)
      throw new Error(`Failed to get products: ${response.status}`);

    return response.json();
  });
}
