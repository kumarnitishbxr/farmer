import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";
const AUTH_STORAGE_KEY = "smart-agri-auth";

export const getStoredAuth = () => {
  try {
    const rawValue = localStorage.getItem(AUTH_STORAGE_KEY);
    return rawValue ? JSON.parse(rawValue) : null;
  } catch {
    return null;
  }
};

export const persistAuth = (auth) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
};

export const clearStoredAuth = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const auth = getStoredAuth();

  if (auth?.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }

  return config;
});

const getErrorMessage = (error, fallbackMessage) =>
  error.response?.data?.message || error.message || fallbackMessage;

const formatCurrency = (amount, suffix = "") => `₹${amount}${suffix}`;

export const loginUser = async (payload) => {
  try {
    const { data } = await api.post("/auth/login", payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to login."));
  }
};

export const registerUser = async (payload) => {
  try {
    const { data } = await api.post("/auth/register", payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to register."));
  }
};

export const fetchMyProfile = async () => {
  try {
    const { data } = await api.get("/auth/me");
    return data.user;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to load your profile."));
  }
};

export const fetchWeatherInfo = async (city = "Patna") => {
  try {
    const { data } = await api.get("/weather", {
      params: { city },
    });

    return {
      location: data.weather.city,
      temperature: Math.round(data.weather.temperature),
      condition: data.weather.condition,
      humidity: data.weather.humidity,
      windSpeed: data.weather.windSpeed,
      rainfallChance: "N/A",
    };
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch weather information."));
  }
};

export const fetchCropRecommendations = async ({
  soilType = "loamy",
  location = "Bihar",
  season = "Kharif",
} = {}) => {
  try {
    const { data } = await api.post("/crops/recommend", {
      soilType,
      location,
      season,
    });

    return data.recommendations.map((crop, index) => ({
      id: crop._id || `${crop.name}-${index}`,
      name: crop.name,
      match: `${94 - index * 6}% suitability`,
      reason: crop.notes || "Aligned with the selected season, location, and soil type.",
      waterRequirement: crop.waterRequirement || "Moderate",
    }));
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch crop recommendations."));
  }
};

export const fetchMarketPrices = async () => {
  try {
    const { data } = await api.get("/mandi/prices");

    return data.data.map((item, index) => ({
      id: `${item.crop}-${item.market}-${index}`,
      crop: item.crop,
      market: item.market,
      price: formatCurrency(item.pricePerQuintal, "/quintal"),
      trend:
        item.trend === "up"
          ? "Up 2.4%"
          : item.trend === "down"
            ? "Down 1.2%"
            : "Stable",
    }));
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch mandi prices."));
  }
};

export const fetchMarketplaceProducts = async () => {
  try {
    const { data } = await api.get("/products");

    return data.data.map((product) => ({
      id: product._id,
      name: product.name,
      category: product.category,
      description: product.description,
      price: formatCurrency(product.price),
      seller: product.seller?.name || "Unknown seller",
      stock: `${product.quantity} ${product.unit}`,
      quantity: product.quantity,
      location: product.location || "N/A",
    }));
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch marketplace products."));
  }
};

export const createMarketplaceProduct = async (payload) => {
  try {
    const { data } = await api.post("/products", payload);
    return data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to create product listing."));
  }
};

export const purchaseProduct = async (payload) => {
  try {
    const { data } = await api.post("/orders", payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to place order."));
  }
};

export const fetchEquipmentRentals = async () => {
  try {
    const { data } = await api.get("/equipment", {
      params: { available: true },
    });

    return data.data.map((item) => ({
      id: item._id,
      equipment: item.name,
      type: item.type,
      location: item.location,
      availability: item.isAvailable ? "Available now" : "Unavailable",
      rate: formatCurrency(item.rentalPricePerDay, "/day"),
      owner: item.owner?.name || "Equipment owner",
      description: item.description,
    }));
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to fetch equipment rentals."));
  }
};

export const createEquipment = async (payload) => {
  try {
    const { data } = await api.post("/equipment", payload);
    return data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to create equipment listing."));
  }
};

export const rentEquipment = async (equipmentId, rentalDays) => {
  try {
    const { data } = await api.post(`/equipment/${equipmentId}/rent`, {
      rentalDays,
    });
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Unable to rent equipment."));
  }
};

export default api;
