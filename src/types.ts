export interface PriceDataPoint {
  month: string;
  lada: number;
  sawit: number;
  karet: number;
}

export interface CommodityPricesResponse {
  prices: PriceDataPoint[];
  lastUpdated: string;
  sources: string;
}

export interface Report {
  id: string;
  title: string;
  category: "tambang" | "pertanian" | "kebencanaan" | "infrastruktur";
  location: string;
  description: string;
  status: "Menunggu Tindakan" | "Sedang Diselidiki" | "Sedang Ditangani" | "Selesai";
  reporter: string;
  createdAt: string;
  isUrgent: boolean;
  photoUrl?: string;
}

export interface HistoryEvent {
  year: string;
  title: string;
  location: string;
  description: string;
  figures: string[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  rating: number;
  ingredients: string;
  history: string;
  description: string;
  imageAlt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
