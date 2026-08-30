import Redis from "ioredis";
import { REDIS_URL } from "./env.js";

let redis;

const createRedisClient = () => {
  const client = new Redis(REDIS_URL || "redis://localhost:6379", {
    // Retry connection with exponential backoff
    retryStrategy(times) {
      const delay = Math.min(times * 100, 3000);
      return delay;
    },
    // Don't crash the server if Redis is unavailable
    lazyConnect: false,
    maxRetriesPerRequest: 3,
  });

  client.on("connect", () => {
    console.log("✅ Redis connected");
  });

  client.on("error", (err) => {
    console.error("❌ Redis error:", err.message);
  });

  client.on("reconnecting", () => {
    console.log("🔄 Redis reconnecting...");
  });

  return client;
};

redis = createRedisClient();

/**
 * Safe get — returns null if Redis is unavailable
 */
export async function cacheGet(key) {
  try {
    const val = await redis.get(key);
    return val ? JSON.parse(val) : null;
  } catch (err) {
    console.error(`Redis GET error [${key}]:`, err.message);
    return null;
  }
}

/**
 * Safe set with TTL (in seconds) — silently fails if Redis is unavailable
 */
export async function cacheSet(key, value, ttlSeconds) {
  try {
    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch (err) {
    console.error(`Redis SET error [${key}]:`, err.message);
  }
}

/**
 * Delete a cache key
 */
export async function cacheDel(key) {
  try {
    await redis.del(key);
  } catch (err) {
    console.error(`Redis DEL error [${key}]:`, err.message);
  }
}

export default redis;
