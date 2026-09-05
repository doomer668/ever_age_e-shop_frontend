import { products as fallbackProducts, type Product } from "../data/products";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
const USE_LOCAL_FALLBACK = import.meta.env.DEV;

export const productApi = {
    async getAll(): Promise<Product[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/items/all`);
            if (!response.ok) {
                const error = await response.text();
                console.error("API Error:", response.status, error);
                throw new Error(`Failed to fetch products: ${response.status}`);
            }
            return response.json();
        } catch (error) {
            if (!USE_LOCAL_FALLBACK) throw error;

            console.warn("Using local product fallback:", error);
            return fallbackProducts;
        }
    },

    async getById(id: string): Promise<Product> {
        try {
            const response = await fetch(`${API_BASE_URL}/items/${id}`);
            if (!response.ok) {
                const error = await response.text();
                console.error("API Error:", response.status, error);
                throw new Error(`Product not found: ${response.status}`);
            }
            return response.json();
        } catch (error) {
            if (!USE_LOCAL_FALLBACK) throw error;

            const product = fallbackProducts.find((item) => item.uuid === id);
            if (product) return product;

            throw error;
        }
    },
};

export const orderApi = {
    async getBySessionId(sessionId: string): Promise<unknown> {
        const response = await fetch(`${API_BASE_URL}/orders/by-session/${sessionId}`);
        if (!response.ok) {
            const error = await response.text();
            console.error("API Error:", response.status, error);
            throw new Error(`Failed to fetch order: ${response.status}`);
        }
        return response.json();
    },

    async trackOrder(orderNumber: string): Promise<unknown> {
        const response = await fetch(`${API_BASE_URL}/orders/track/${orderNumber}`);
        if (!response.ok) {
            const error = await response.text();
            console.error("API Error:", response.status, error);
            throw new Error(`Failed to track order: ${response.status}`);
        }
        return response.json();
    },
};
