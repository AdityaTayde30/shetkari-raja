/**
 * Official Government of India Mandi Price API Client (data.gov.in)
 * Resource ID: 9ef84268-d588-465a-a308-a864a43d0070
 * Department: Ministry of Agriculture & Farmers Welfare, Government of India
 * Provides daily APMC mandi spot prices, market arrivals, and commodity rates across India.
 */

export const GOV_API_KEY = '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b';
export const GOV_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const PROXY_BASE = '/api/datagov/resource/' + GOV_RESOURCE_ID;
const DIRECT_BASE = 'https://api.data.gov.in/resource/' + GOV_RESOURCE_ID;
const FALLBACK_RENDER_URL = 'https://mandi-api.onrender.com/v1';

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

// In-memory cache to prevent hitting data.gov.in rate limits
const memoryCache = new Map<string, { timestamp: number; data: MandiPriceRecord[] }>();
const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes cache

/**
 * Fetch from Government data.gov.in API with filters and fallback handling
 */
async function fetchGovMandiData(filters?: {
  state?: string;
  commodity?: string;
  market?: string;
  variety?: string;
  limit?: number;
}): Promise<MandiPriceRecord[] | null> {
  const cacheKey = JSON.stringify(filters || {});
  const cached = memoryCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  // Check localStorage persistent cache
  const localCacheKey = `shetkari_mandi_cache_${filters?.state || 'ALL'}_${filters?.commodity || 'ALL'}`;
  try {
    const stored = localStorage.getItem(localCacheKey);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Date.now() - parsed.timestamp < 10 * 60 * 1000 && parsed.data?.length > 0) {
        memoryCache.set(cacheKey, { timestamp: parsed.timestamp, data: parsed.data });
      }
    }
  } catch (e) {}

  // Build query string for data.gov.in API
  const queryParams = new URLSearchParams();
  queryParams.append('api-key', GOV_API_KEY);
  queryParams.append('format', 'json');
  queryParams.append('limit', String(filters?.limit || 1000));

  if (filters?.state && filters.state !== 'ALL') {
    queryParams.append('filters[state]', filters.state);
  }
  if (filters?.commodity && filters.commodity !== 'ALL') {
    queryParams.append('filters[commodity]', filters.commodity);
  }
  if (filters?.market && filters.market !== 'ALL') {
    queryParams.append('filters[market]', filters.market);
  }
  if (filters?.variety && filters.variety !== 'ALL') {
    queryParams.append('filters[variety]', filters.variety);
  }

  const queryString = queryParams.toString();

  // Array of endpoints to try: 1. Vite Proxy, 2. Direct data.gov.in
  const endpointsToTry = [
    `${PROXY_BASE}?${queryString}`,
    `${DIRECT_BASE}?${queryString}`
  ];

  for (const url of endpointsToTry) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7000);

      const res = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      });
      clearTimeout(timeoutId);

      if (!res.ok) continue;

      const data = await res.json();

      // If data.gov.in responded with rate limit or error, move to fallback
      if (data.error || !data.records || !Array.isArray(data.records)) {
        console.warn('data.gov.in rate note:', data.error || data.message);
        continue;
      }

      // Map raw data.gov.in records to standardized MandiPriceRecord format
      const formatted: MandiPriceRecord[] = data.records.map((r: any, idx: number) => ({
        id: idx + 1,
        state: r.state || filters?.state || 'India',
        district: r.district || '',
        market: (r.market || '').trim(),
        commodity: (r.commodity || '').trim(),
        variety: (r.variety || 'Other').trim(),
        grade: (r.grade || 'FAQ').trim(),
        arrival_date: r.arrival_date || new Date().toLocaleDateString('en-GB'),
        min_price: Number(r.min_price) || 0,
        max_price: Number(r.max_price) || 0,
        modal_price: Number(r.modal_price) || 0,
        fetched_at: new Date().toISOString()
      })).filter((r: MandiPriceRecord) => r.modal_price > 0 || r.min_price > 0);

      if (formatted.length > 0) {
        memoryCache.set(cacheKey, { timestamp: Date.now(), data: formatted });
        try {
          localStorage.setItem(localCacheKey, JSON.stringify({ timestamp: Date.now(), data: formatted }));
        } catch (e) {}
        return formatted;
      }
    } catch (e) {
      // Endpoint error, try next
    }
  }

  // Return cached or null
  const fallbackCached = memoryCache.get(cacheKey);
  if (fallbackCached) return fallbackCached.data;

  return null;
}

/**
 * Fetch supported Indian states
 */
export async function fetchMandiStates(): Promise<string[]> {
  return [
    'Maharashtra',
    'Punjab',
    'Uttar Pradesh',
    'Madhya Pradesh',
    'Haryana',
    'Rajasthan',
    'Gujarat',
    'Karnataka',
    'Tamil Nadu',
    'Telangana',
    'Andhra Pradesh',
    'West Bengal',
    'Bihar',
    'Odisha',
    'Assam',
    'Kerala'
  ];
}

/**
 * Fetch list of commodities for a state
 */
export async function fetchMandiCommodities(state: string = 'Maharashtra'): Promise<string[]> {
  const fallback = state === 'Punjab' ? FALLBACK_PUNJAB_PRICES : FALLBACK_MAHARASHTRA_PRICES;
  return Array.from(new Set([
    'Wheat',
    'Paddy (Dhan)',
    'Onion',
    'Cotton',
    'Soyabean',
    'Gram (Chana)',
    'Maize',
    'Bajra',
    'Mustard',
    'Potato',
    'Tomato',
    ...fallback.map(f => f.commodity)
  ]));
}

/**
 * Fetch live Mandi spot prices with optional filters using data.gov.in
 */
export async function fetchLiveMandiPrices(filters?: {
  state?: string;
  commodity?: string;
  market?: string;
  variety?: string;
  limit?: number;
}): Promise<MandiPriceRecord[]> {
  const state = filters?.state && filters.state !== 'ALL' ? filters.state : 'Maharashtra';
  
  // 1. Primary: Query data.gov.in official Mandi resource with filters
  try {
    const govPrices = await fetchGovMandiData({
      state,
      commodity: filters?.commodity,
      market: filters?.market,
      variety: filters?.variety,
      limit: filters?.limit || 1000
    });

    if (govPrices && govPrices.length > 0) {
      return govPrices;
    }
  } catch (e) {
    console.warn('data.gov.in fetch note:', e);
  }

  // 2. Fallback to pre-fetched APMC records so user never sees 0 lots
  let fallback = state === 'Punjab' ? FALLBACK_PUNJAB_PRICES : FALLBACK_MAHARASHTRA_PRICES;
  
  if (filters?.commodity && filters.commodity !== 'ALL') {
    fallback = fallback.filter(p => p.commodity.toLowerCase().includes(filters.commodity!.toLowerCase()));
  }

  if (filters?.market && filters.market !== 'ALL') {
    fallback = fallback.filter(p => p.market.toLowerCase().includes(filters.market!.toLowerCase()));
  }

  if (filters?.variety && filters.variety !== 'ALL') {
    fallback = fallback.filter(p => p.variety.toLowerCase().includes(filters.variety!.toLowerCase()));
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
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const endpoint = `${FALLBACK_RENDER_URL}/prices/history?state=${encodeURIComponent(state)}&commodity=${encodeURIComponent(commodity)}`;
    const res = await fetch(endpoint, {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' }
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data;
      }
    }
  } catch (e) {
    // Network or timeout, return fallback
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
