import fetch from "node-fetch";
import { POPULAR_STOCK_SYMBOLS } from "../config/constants.js";
import {
  getDateRange,
  validateArticle,
  formatArticle,
  formatPrice,
  formatChangePercent,
  formatMarketCapValue,
} from "../utils/helpers.js";
import { FINNHUB_API_KEY, FINNHUB_BASE_URL } from "../config/env.js";
import { cacheGet, cacheSet } from "../config/redis.js";

// Cache TTLs (in seconds)
const TTL = {
  POPULAR_STOCKS: 10 * 60,   // 10 minutes — sorted by activity, refreshes periodically
  SEARCH_RESULTS: 5 * 60,    // 5 minutes  — search queries
  STOCK_DETAILS: 2 * 60,     // 2 minutes  — price data changes fast
  NEWS: 15 * 60,             // 15 minutes — news articles
};

// Generic fetch wrapper
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Fetch failed ${res.status}: ${text}`);
  }
  return await res.json();
}

/**
 * Fetches company-specific news for provided symbols or general market news as a fallback.
 * @param {string[]} symbols - Array of stock symbols.
 * @returns {Promise<Object[]>} - Array of formatted news articles.
 */
export async function getNews(symbols = []) {
  const cacheKey = `news:${symbols.join(",")}`;
  const cached = await cacheGet(cacheKey);
  if (cached) return cached;

  try {
    const range = getDateRange(5);
    const token = FINNHUB_API_KEY;
    if (!token) throw new Error("FINNHUB API key not configured");

    const cleanSymbols = symbols.map((s) => s.trim().toUpperCase()).filter(Boolean);
    const maxArticles = 6;

    if (cleanSymbols.length > 0) {
      const perSymbolArticles = {};

      await Promise.all(
        cleanSymbols.map(async (sym) => {
          try {
            const url = `${FINNHUB_BASE_URL}/company-news?symbol=${sym}&from=${range.from}&to=${range.to}&token=${token}`;
            const articles = await fetchJSON(url);
            perSymbolArticles[sym] = (articles || []).filter(validateArticle);
          } catch (err) {
            console.error("Error fetching company news for", sym, err);
            perSymbolArticles[sym] = [];
          }
        })
      );

      const collected = [];
      for (let round = 0; round < maxArticles; round++) {
        for (const sym of cleanSymbols) {
          const list = perSymbolArticles[sym] || [];
          if (list.length === 0) continue;
          const article = list.shift();
          if (!article || !validateArticle(article)) continue;
          collected.push(formatArticle(article, true, sym, round));
          if (collected.length >= maxArticles) break;
        }
        if (collected.length >= maxArticles) break;
      }

      if (collected.length > 0) {
        collected.sort((a, b) => (b.datetime || 0) - (a.datetime || 0));
        const result = collected.slice(0, maxArticles);
        await cacheSet(cacheKey, result, TTL.NEWS);
        return result;
      }
    }

    // Fallback: general market news
    const url = `${FINNHUB_BASE_URL}/news?category=general&token=${token}`;
    const general = await fetchJSON(url);

    const seen = new Set();
    const unique = [];

    for (const art of general || []) {
      if (!validateArticle(art)) continue;
      const key = `${art.id}-${art.url}-${art.headline}`;
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(art);
      if (unique.length >= 20) break;
    }

    const result = unique
      .slice(0, maxArticles)
      .map((a, idx) => formatArticle(a, false, undefined, idx));

    await cacheSet(cacheKey, result, TTL.NEWS);
    return result;
  } catch (err) {
    console.error("getNews error:", err);
    throw new Error("Failed to fetch news");
  }
}

/**
 * Fetches dynamic popular stocks — sorted by absolute % change (most active).
 * Fetches real-time quotes for a broad pool and returns the top movers.
 * Result is cached for 10 minutes.
 */
async function getDynamicPopularStocks(token) {
  const cacheKey = "popular:stocks";
  const cached = await cacheGet(cacheKey);
  if (cached) return cached;

  // Fetch quotes for all symbols in our pool in parallel
  const quotes = await Promise.allSettled(
    POPULAR_STOCK_SYMBOLS.map(async (sym) => {
      try {
        const [quoteData, profileData] = await Promise.all([
          fetchJSON(`${FINNHUB_BASE_URL}/quote?symbol=${sym}&token=${token}`),
          fetchJSON(`${FINNHUB_BASE_URL}/stock/profile2?symbol=${sym}&token=${token}`),
        ]);
        return {
          symbol: sym,
          name: profileData?.name || sym,
          exchange: profileData?.exchange || "US",
          type: "Common Stock",
          changePercent: quoteData?.dp ?? 0,
        };
      } catch {
        return null;
      }
    })
  );

  const stocks = quotes
    .filter((r) => r.status === "fulfilled" && r.value !== null)
    .map((r) => r.value)
    // Sort by absolute % change — highest movers first
    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));

  // Return top 15, strip changePercent from final shape
  const result = stocks.slice(0, 15).map(({ symbol, name, exchange, type }) => ({
    symbol,
    name,
    exchange,
    type,
    isInWatchlist: false,
  }));

  await cacheSet(cacheKey, result, TTL.POPULAR_STOCKS);
  return result;
}

/**
 * Searches for stocks by query, or returns dynamic popular stocks if query is empty.
 * @param {string} query - Search query.
 * @returns {Promise<Object[]>} - Array of stock search results.
 */
export async function searchStocks(query = "") {
  const trimmed = query.trim();
  const cacheKey = trimmed ? `search:${trimmed.toLowerCase()}` : "popular:stocks";

  const token = FINNHUB_API_KEY;
  if (!token) {
    console.error("Missing FINNHUB API key");
    return [];
  }

  try {
    // Empty query — return dynamic popular/most-active stocks
    if (!trimmed) {
      return await getDynamicPopularStocks(token);
    }

    // Search query — check cache first
    const cached = await cacheGet(cacheKey);
    if (cached) return cached;

    const url = `${FINNHUB_BASE_URL}/search?q=${encodeURIComponent(trimmed)}&token=${token}`;
    const data = await fetchJSON(url);
    const results = Array.isArray(data?.result) ? data.result : [];

    const formatted = results.slice(0, 15).map((r) => ({
      symbol: (r.symbol || "").toUpperCase(),
      name: r.description || r.symbol,
      exchange: r.exchange || "US",
      type: r.type || "Stock",
      isInWatchlist: false,
    }));

    await cacheSet(cacheKey, formatted, TTL.SEARCH_RESULTS);
    return formatted;
  } catch (err) {
    console.error("Error in stock search:", err);
    return [];
  }
}

/**
 * Fetches detailed stock data (quote, profile, financials) by symbol.
 * @param {string} symbol - The stock symbol.
 * @returns {Promise<Object>} - The structured stock detail object.
 */
export async function getStocksDetails(symbol) {
  const cleanSymbol = symbol.trim().toUpperCase();
  const cacheKey = `details:${cleanSymbol}`;
  const token = FINNHUB_API_KEY;

  // Check cache first
  const cached = await cacheGet(cacheKey);
  if (cached) return cached;

  try {
    if (!token) {
      throw new Error("FINNHUB API key not configured");
    }

    const [quote, profile, financials] = await Promise.all([
      fetchJSON(`${FINNHUB_BASE_URL}/quote?symbol=${cleanSymbol}&token=${token}`),
      fetchJSON(`${FINNHUB_BASE_URL}/stock/profile2?symbol=${cleanSymbol}&token=${token}`),
      fetchJSON(`${FINNHUB_BASE_URL}/stock/metric?symbol=${cleanSymbol}&metric=all&token=${token}`),
    ]);

    if (!quote?.c || !profile?.name) {
      if (!profile?.ticker) {
        throw new Error("Invalid stock data received from API");
      }
    }

    const changePercent = quote.dp || 0;
    const peRatio = financials?.metric?.peNormalizedAnnual || null;
    const beta = financials?.metric?.beta || null;
    const dividendYield = financials?.metric?.dividendYieldIndicatedAnnual || null;
    const revenueGrowthTTMYoy = financials?.metric?.revenueGrowthTTMYoy || null;
    const weekHigh52 = financials?.metric?.["52WeekHigh"] || null;
    const weekLow52 = financials?.metric?.["52WeekLow"] || null;

    const result = {
      symbol: cleanSymbol,
      company: profile?.name || profile?.ticker || cleanSymbol,
      currentPrice: quote.c,
      changePercent,
      priceFormatted: formatPrice(quote.c),
      changeFormatted: formatChangePercent(changePercent),
      peRatio: peRatio?.toFixed(1) || null,
      marketCapFormatted: formatMarketCapValue(profile?.marketCapitalization || 0),
      // Extended metrics for personalization
      beta: beta !== null ? parseFloat(beta.toFixed(2)) : null,
      dividendYield: dividendYield !== null ? parseFloat(dividendYield.toFixed(2)) : null,
      revenueGrowthTTMYoy: revenueGrowthTTMYoy !== null ? parseFloat(revenueGrowthTTMYoy.toFixed(2)) : null,
      weekHigh52: weekHigh52 !== null ? parseFloat(weekHigh52.toFixed(2)) : null,
      weekLow52: weekLow52 !== null ? parseFloat(weekLow52.toFixed(2)) : null,
    };

    await cacheSet(cacheKey, result, TTL.STOCK_DETAILS);
    return result;
  } catch (error) {
    console.error(`Error fetching details for ${cleanSymbol}:`, error);
    throw new Error("Failed to fetch stock details");
  }
}