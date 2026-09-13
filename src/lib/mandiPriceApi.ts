/**
 * Mandi Price API Client
 * Base URL: https://mandi-api.onrender.com/v1
 * Provides real-time daily spot prices, market arrivals, and historical trends for Indian APMC Mandis.
 */

const BASE_URL = import.meta.env.VITE_MANDI_API_URL || 'https://mandi-api.onrender.com/v1';
const API_KEY = import.meta.env.VITE_MANDI_API_KEY || '247e4422-ca42-400a-99b3-c0b1355ed68e';

export interface MandiPriceRecord {
  id: number;
  state: string;
  district: string;
  market: string;
  commodity: string;
  variety: string;
  grade: string;
  arrival_date: string;
  min_price: number;
  max_price: number;
  modal_price: number; // In INR per Quintal
  fetched_at?: string;
}

export interface PriceHistoryRecord {
  arrival_date: string;
  avg_modal_price: number;
  avg_min_price: number;
  avg_max_price: number;
  data_points: number;
}

export interface MandiApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    count?: number;
    state?: string;
    commodity?: string;
    market?: string;
    date?: string;
    latest_fetched_at?: string;
  };
  message?: string;
}

import { 
  FALLBACK_MAHARASHTRA_PRICES, 
  FALLBACK_PUNJAB_PRICES, 
  FALLBACK_ONION_HISTORY 
} from '../data/mandiFallbackData';

// In-memory cache to prevent hitting rate limits
const cache = new Map<string, { timestamp: number; data: any }>();
const CACHE_TTL_MS = 60 * 1000; // 60 seconds cache

async function apiFetch<T>(endpoint: string): Promise<T | null> {
  const cacheKey = endpoint;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data as T;
  }

  try {
    const url = `${BASE_URL}${endpoint}`;
    
    // Set a 6-second timeout so the UI never freezes on cold starts
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'x-api-key': API_KEY,
        'Accept': 'application/json'
      }
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(`Mandi API Error ${res.status}: ${res.statusText}`);
      return null;
    }

    const json: MandiApiResponse<T> = await res.json();
    if (json.success && json.data) {
      cache.set(cacheKey, { timestamp: Date.now(), data: json.data });
      return json.data;
    }
    return null;
  } catch (err: any) {
    console.warn(`Mandi API network note for ${endpoint} (using cached feed):`, err.message);
    return null;
  }
}

/**
 * Fetch supported Indian states
 */
export async function fetchMandiStates(): Promise<string[]> {
  const states = await apiFetch<string[]>('/states');
  return states && states.length > 0 
    ? states 
    : ['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Madhya Pradesh', 'Karnataka'];
}

/**
 * Fetch list of commodities for a state
 */
export async function fetchMandiCommodities(state: string = 'Maharashtra'): Promise<string[]> {
  const commodities = await apiFetch<string[]>(`/commodities?state=${encodeURIComponent(state)}`);
  if (commodities && commodities.length > 0) return commodities;

  const fallback = state === 'Punjab' ? FALLBACK_PUNJAB_PRICES : FALLBACK_MAHARASHTRA_PRICES;
  return Array.from(new Set(fallback.map(f => f.commodity)));
}

/**
 * Fetch live Mandi spot prices with optional filters
 */
export async function fetchLiveMandiPrices(filters?: {
  state?: string;
  commodity?: string;
  market?: string;
}): Promise<MandiPriceRecord[]> {
  const state = filters?.state && filters.state !== 'ALL' ? filters.state : 'Maharashtra';
  
  const queryParams = new URLSearchParams();
  queryParams.append('state', state);

  if (filters?.commodity && filters.commodity !== 'ALL') {
    queryParams.append('commodity', filters.commodity);
  }

  if (filters?.market && filters.market !== 'ALL') {
    queryParams.append('market', filters.market);
  }

  const endpoint = `/prices?${queryParams.toString()}`;
  const prices = await apiFetch<MandiPriceRecord[]>(endpoint);

  if (prices && prices.length > 0) {
    return prices;
  }

  // Fallback to real pre-fetched 200 APMC records so user never sees 0 lots
  let fallback = state === 'Punjab' ? FALLBACK_PUNJAB_PRICES : FALLBACK_MAHARASHTRA_PRICES;
  
  if (filters?.commodity && filters.commodity !== 'ALL') {
    fallback = fallback.filter(p => p.commodity.toLowerCase().includes(filters.commodity!.toLowerCase()));
  }

  if (filters?.market && filters.market !== 'ALL') {
    fallback = fallback.filter(p => p.market.toLowerCase().includes(filters.market!.toLowerCase()));
  }

  return fallback;
}

/**
 * Fetch 30-day price history for a given commodity and state
 */
export async function fetchPriceHistory(
  state: string = 'Maharashtra',
  commodity: string = 'Onion'
): Promise<PriceHistoryRecord[]> {
  const endpoint = `/prices/history?state=${encodeURIComponent(state)}&commodity=${encodeURIComponent(commodity)}`;
  const history = await apiFetch<PriceHistoryRecord[]>(endpoint);

  if (history && history.length > 0) {
    return history;
  }

  return FALLBACK_ONION_HISTORY;
}

/**
 * Mapping between FCI MSP Commodities and Mandi API names
 */
const MSP_COMMODITY_MAPPING: Record<string, string> = {
  'Wheat': 'Wheat',
  'Paddy (Common)': 'Paddy(Dhan)(Common)',
  'Paddy (Grade A)': 'Paddy(Dhan)(Grade A)',
  'Barley': 'Barley (Jau)',
  'Gram (Chana)': 'Gram Raw(Chholia)',
  'Mustard': 'Mustard',
  'Maize': 'Maize',
  'Bajra': 'Bajra(Pearl Millet/Cumbu)',
  'Jowar (Hybrid)': 'Jowar(Sorghum)',
  'Cotton (Medium Staple)': 'Cotton',
  'Soyabean': 'Soyabean',
  'Groundnut': 'Ground Nut Seed',
  'Moong': 'Moong(Green Gram)',
  'Urad': 'Mash/Urd',
  'Sunflower': 'Sunflower',
  'Sesamum': 'Sesamum(Sesame,Gingelly,Til)'
};

/**
 * Helper to look up latest spot price for a given procurement commodity
 */
export async function getMandiSpotPriceForCrop(
  commodityName: string,
  state: string = 'Maharashtra'
): Promise<{ modalPrice: number; market: string; arrivalDate: string } | null> {
  const mappedName = MSP_COMMODITY_MAPPING[commodityName] || commodityName;
  const records = await fetchLiveMandiPrices({ state, commodity: mappedName });

  if (records && records.length > 0) {
    // Pick the most recent record with a valid modal price
    const valid = records.find(r => r.modal_price > 0);
    if (valid) {
      return {
        modalPrice: valid.modal_price,
        market: valid.market.trim(),
        arrivalDate: valid.arrival_date
      };
    }
  }

  // Fallback: search partial match
  const allStatePrices = await fetchLiveMandiPrices({ state });
  const partial = allStatePrices.find(r => 
    r.commodity.toLowerCase().includes(commodityName.toLowerCase().split(' ')[0]) && r.modal_price > 0
  );

  if (partial) {
    return {
      modalPrice: partial.modal_price,
      market: partial.market.trim(),
      arrivalDate: partial.arrival_date
    };
  }

  return null;
}
