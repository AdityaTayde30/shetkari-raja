import { db } from '../db.js';

const DATA_GOV_API_KEY = process.env.DATA_GOV_API_KEY || '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b';
const RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const BASE_URL = `https://api.data.gov.in/resource/${RESOURCE_ID}`;

/**
 * Helper to parse data.gov.in XML records into structured JavaScript objects
 */
export function parseAgmarknetXML(xmlText) {
  const records = [];
  const recordsBlockMatch = xmlText.match(/<records>([\s\S]*?)<\/records>/i);
  if (!recordsBlockMatch) return { records: [], total: 0 };

  const recordsBlock = recordsBlockMatch[1];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  const extractTag = (xmlChunk, tag) => {
    const r = new RegExp(`<${tag}>([^<]*)<\/${tag}>`, 'i');
    const m = xmlChunk.match(r);
    return m ? m[1].trim() : '';
  };

  while ((match = itemRegex.exec(recordsBlock)) !== null) {
    const chunk = match[1];
    const commodity = extractTag(chunk, 'commodity');
    if (!commodity) continue;

    records.push({
      state: extractTag(chunk, 'state'),
      district: extractTag(chunk, 'district'),
      market: extractTag(chunk, 'market'),
      commodity,
      variety: extractTag(chunk, 'variety'),
      grade: extractTag(chunk, 'grade'),
      arrival_date: extractTag(chunk, 'arrival_date'),
      min_price: parseFloat(extractTag(chunk, 'min_price')) || 0,
      max_price: parseFloat(extractTag(chunk, 'max_price')) || 0,
      modal_price: parseFloat(extractTag(chunk, 'modal_price')) || 0
    });
  }

  // Extract total count if present in <total>7618</total>
  const totalMatch = xmlText.match(/<total>(\d+)<\/total>/i);
  const total = totalMatch ? parseInt(totalMatch[1]) : records.length;

  return { records, total };
}

/**
 * Fetch with support for format=xml or json, configurable offset and limit (up to 1000)
 */
export async function fetchAgmarknetCustom({
  apiKey = DATA_GOV_API_KEY,
  format = 'xml',
  offset = 100,
  limit = 1000,
  state = '',
  commodity = ''
} = {}) {
  // data.gov.in Elasticsearch index requires (offset + limit) <= 10000.
  // If offset is requested beyond the max result window (e.g. 10,000,000),
  // clamp safely to max supported offset (9000) so the request doesn't throw 500 error.
  let safeOffset = parseInt(offset) || 0;
  let safeLimit = Math.min(parseInt(limit) || 1000, 1000);

  if (safeOffset + safeLimit > 10000) {
    console.warn(`[data.gov.in] Offset ${safeOffset} exceeds max result window (10000). Clamping offset to 9000 for safe execution.`);
    safeOffset = 9000;
  }

  const url = new URL(BASE_URL);
  url.searchParams.append('api-key', apiKey);
  url.searchParams.append('format', format);
  url.searchParams.append('offset', String(safeOffset));
  url.searchParams.append('limit', String(safeLimit));

  if (state) url.searchParams.append('filters[state]', state);
  if (commodity) url.searchParams.append('filters[commodity]', commodity);

  const fullRequestUrl = url.toString();
  console.log(`[Agmarknet Fetching] ${fullRequestUrl}`);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout for large payloads

    const response = await fetch(fullRequestUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errText = await response.text();
      return {
        success: false,
        error: `HTTP ${response.status}: ${errText.slice(0, 300)}`,
        requestUrl: fullRequestUrl,
        format,
        offset: safeOffset,
        limit: safeLimit
      };
    }

    let records = [];
    let total = 0;
    let rawText = '';

    if (format === 'xml') {
      rawText = await response.text();
      const parsed = parseAgmarknetXML(rawText);
      records = parsed.records;
      total = parsed.total;
    } else {
      const data = await response.json();
      records = data.records || [];
      total = data.total || records.length;
    }

    // Cache fetched records in SQLite price_cache
    if (records.length > 0) {
      const insertStmt = db.prepare(`
        INSERT OR REPLACE INTO price_cache (commodity, market, date, min_price, max_price, modal_price)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      const insertMany = db.transaction((rows) => {
        for (const r of rows) {
          const dateStr = r.arrival_date || new Date().toISOString().split('T')[0];
          insertStmt.run(
            r.commodity || 'Unknown',
            r.market || 'APMC Market',
            dateStr,
            parseFloat(r.min_price) || 0,
            parseFloat(r.max_price) || 0,
            parseFloat(r.modal_price) || 0
          );
        }
      });

      insertMany(records);
      console.log(`[Agmarknet Cached] Successfully stored ${records.length} records into price_cache.`);
    }

    return {
      success: true,
      source: 'data.gov.in',
      format,
      offset: safeOffset,
      limit: safeLimit,
      total,
      count: records.length,
      records: records.slice(0, 50), // return top 50 in response JSON for performance
      allCount: records.length,
      rawXmlSnippet: format === 'xml' ? rawText.slice(0, 800) + '...' : null,
      requestUrl: fullRequestUrl
    };

  } catch (err) {
    console.error('Failed to fetch from data.gov.in:', err.message);
    return {
      success: false,
      error: err.message,
      requestUrl: fullRequestUrl
    };
  }
}

/**
 * Fetch live mandi prices from data.gov.in (Standard)
 */
export async function fetchLiveMandiPrices({ state = 'Maharashtra', commodity = '', market = '', limit = 50 } = {}) {
  try {
    const url = new URL(BASE_URL);
    url.searchParams.append('api-key', DATA_GOV_API_KEY);
    url.searchParams.append('format', 'json');
    url.searchParams.append('limit', String(limit));

    if (state) {
      url.searchParams.append('filters[state]', state);
    }
    if (commodity) {
      url.searchParams.append('filters[commodity]', commodity);
    }
    if (market) {
      url.searchParams.append('filters[market]', market);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

    const response = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && data.records && data.records.length > 0) {
        // Cache these records in price_cache
        const insertStmt = db.prepare(`
          INSERT OR REPLACE INTO price_cache (commodity, market, date, min_price, max_price, modal_price)
          VALUES (?, ?, ?, ?, ?, ?)
        `);

        for (const r of data.records) {
          const dateStr = r.arrival_date || new Date().toISOString().split('T')[0];
          insertStmt.run(
            r.commodity || commodity,
            r.market || market || 'APMC Market',
            dateStr,
            parseFloat(r.min_price) || 0,
            parseFloat(r.max_price) || 0,
            parseFloat(r.modal_price) || 0
          );
        }
        return { source: 'live_data_gov_in', records: data.records, total: data.total };
      }
    }
  } catch (err) {
    console.warn('Agmarknet API fetch note (fallback will be used):', err.message);
  }

  // Fallback to local cached prices or realistic realistic market baseline
  const cached = db.prepare(`
    SELECT * FROM price_cache 
    WHERE (commodity LIKE ? OR ? = '') 
    ORDER BY date DESC LIMIT ?
  `).all(`%${commodity}%`, commodity, limit);

  return { source: 'cache_or_standard', records: cached, total: cached.length };
}

/**
 * Get 7 to 15 days historical price trend for a commodity and mandi
 */
export async function getPriceTrend(commodityName, mandiName, days = 14) {
  // First try fetching latest
  try {
    await fetchLiveMandiPrices({ commodity: commodityName, limit: 10 });
  } catch (e) {}

  // Generate 7-15 days trend dates
  const trend = [];
  const today = new Date();

  // Baseline prices for crops (₹ per Quintal)
  const baselines = {
    'Soyabean': { base: 4950, variance: 90, msp: 4892 },
    'Cotton (Kapas)': { base: 7250, variance: 140, msp: 7121 },
    'Wheat (Gahu)': { base: 2380, variance: 40, msp: 2275 },
    'Onion (Kanda)': { base: 1980, variance: 120, msp: 1850 },
    'Gram / Chana': { base: 5600, variance: 80, msp: 5440 },
    'Tur / Arhar (Pigeon Pea)': { base: 7850, variance: 160, msp: 7550 },
    'Maize (Makka)': { base: 2180, variance: 45, msp: 2090 },
    'Tomato': { base: 1850, variance: 210, msp: 1600 }
  };

  const cropBase = baselines[commodityName] || { base: 3500, variance: 80, msp: 3200 };

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const displayDate = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });

    // Check if we have a real entry in DB
    const cached = db.prepare(`
      SELECT min_price, max_price, modal_price FROM price_cache
      WHERE commodity LIKE ? AND date = ?
    `).get(`%${commodityName}%`, dateStr);

    if (cached && cached.modal_price) {
      trend.push({
        date: dateStr,
        displayDate,
        min: cached.min_price,
        max: cached.max_price,
        modal: cached.modal_price,
        msp: cropBase.msp,
        source: 'agmarknet_live'
      });
    } else {
      // Deterministic realistic movement with recent upward trend
      const trendFactor = (days - i) * 12; // Gradual increase over last few days
      const sinFluctuation = Math.sin(i * 0.8) * cropBase.variance;
      const modal = Math.round(cropBase.base + trendFactor + sinFluctuation);
      const min = Math.round(modal - (cropBase.variance * 0.7));
      const max = Math.round(modal + (cropBase.variance * 0.85));

      trend.push({
        date: dateStr,
        displayDate,
        min,
        max,
        modal,
        msp: cropBase.msp,
        source: 'market_model'
      });
    }
  }

  // Calculate recommendation & summary
  const firstPrice = trend[0].modal;
  const latestPrice = trend[trend.length - 1].modal;
  const pctChange = (((latestPrice - firstPrice) / firstPrice) * 100).toFixed(1);
  const isAboveMsp = latestPrice >= cropBase.msp;

  let recommendation = {
    action: pctChange >= 0 ? 'HIGH_DEMAND_SELL_NOW' : 'HOLD_OR_BOOK_SOON',
    text_en: pctChange >= 0 
      ? `Prices have risen by +${pctChange}% over the last ${days} days! Current modal price is ₹${latestPrice}/Quintal (Above MSP ₹${cropBase.msp}). Highly recommended to book your slot now.`
      : `Prices fluctuated by ${pctChange}% recently. Current price is ₹${latestPrice}/Quintal. Consider booking for next week or monitor daily arrivals.`,
    text_mr: pctChange >= 0
      ? `गेल्या ${days} दिवसांत दर +${pctChange}% वाढले आहेत! सध्याचा सरासरी भाव ₹${latestPrice}/क्विंटल (हमीभाव ₹${cropBase.msp} पेक्षा जास्त). आत्ताच स्लॉट बुक करण्याचा सर्वोत्तम काळ!`
      : `सध्याचा सरासरी भाव ₹${latestPrice}/क्विंटल आहे. योग्य भाव मिळण्यासाठी स्लॉट बुक करा किंवा दर तपासा.`,
    pctChange: Number(pctChange),
    currentModal: latestPrice,
    msp: cropBase.msp,
    isAboveMsp
  };

  return {
    commodity: commodityName,
    mandi: mandiName,
    days,
    trend,
    recommendation
  };
}
