const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
};

export const createClient = async (data) => {
  const result = await request("/clients", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return result.data;
};

export const getClients = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const result = await request(`/clients${query ? `?${query}` : ""}`);

  return result;
};

export const getClientStats = async () => {
  const result = await request("/clients/stats");
  return result.data;
};

export const getClientById = async (id) => {
  const result = await request(`/clients/${id}`);
  return result.data;
};

export const updateClient = async (id, data) => {
  const result = await request(`/clients/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

  return result.data;
};

export const deleteClient = async (id) => {
  const result = await request(`/clients/${id}`, {
    method: "DELETE",
  });

  return result;
};
