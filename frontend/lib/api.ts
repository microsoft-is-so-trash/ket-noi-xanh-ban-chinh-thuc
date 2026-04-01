import { mockProducts } from "./mockData";

const API_BASE_URL = "http://localhost:8000";

export async function fetchProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products/`);
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();
    // Return mock data if backend database is empty for hackathon demo purposes
    if (data.length === 0) return mockProducts;
    return data;
  } catch (error) {
    console.warn("Product fetch error:", error);
    // Return mock data if backend is offline
    return mockProducts;
  }
}

export async function createProduct(data: any) {
  const res = await fetch(`${API_BASE_URL}/products/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create product");
  return res.json();
}

export async function createOrder(data: any) {
  const res = await fetch(`${API_BASE_URL}/orders/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

export async function fetchWeather(lat = 11.9404, lng = 108.4583) {
  try {
    const res = await fetch(`${API_BASE_URL}/weather/?lat=${lat}&lng=${lng}`);
    if (!res.ok) throw new Error("Failed to fetch weather");
    return res.json();
  } catch (error) {
    console.warn("Weather fetch error:", error);
    // Return dummy data so the UI doesn't break
    return {
      location: "Tây Nguyên, Việt Nam (Ngoại tuyến)",
      condition: "Không có dữ liệu",
      icon: "⛅",
      temperature: "--",
      humidity: "--",
      wind_speed: "--",
      warning: null,
      forecast: []
    };
  }
}

export async function chatWithAI(messages: any[], userRole: string, sessionId?: string) {
  const payload = { messages, user_role: userRole, session_id: sessionId };
  const res = await fetch(`${API_BASE_URL}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to chat with AI");
  return res.json();
}

export function getOrderStreamUrl() {
  return `${API_BASE_URL}/orders/stream`;
}

export async function fetchOrders(farmerId?: string, buyerId?: string) {
  try {
    let url = `${API_BASE_URL}/orders/`;
    const params = new URLSearchParams();
    if (farmerId) params.append("farmer_id", farmerId);
    if (buyerId) params.append("buyer_id", buyerId);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch orders");
    return res.json();
  } catch (error) {
    console.warn("Order fetch error:", error);
    return [];
  }
}
