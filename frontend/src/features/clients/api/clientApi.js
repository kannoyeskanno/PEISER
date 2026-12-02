
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

export async function createClient(clientData) {
  const response = await fetch(`${API_URL}/clients`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(clientData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to register client.");
  }

  return result.data;
}
