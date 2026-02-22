import NodeCache from "node-cache";
import { logger } from "../../configs/logger";

export class CacheProvider {
  private static instance: CacheProvider;
  private cache: NodeCache;

  private constructor() {
    this.cache = new NodeCache({
      stdTTL: 0,      
      useClones: false 
    });
  }

  static getInstance(): CacheProvider {
    if (!CacheProvider.instance) {
      CacheProvider.instance = new CacheProvider();
    }
    return CacheProvider.instance;
  }

  get<T>(key: string): T | null {
    const value = this.cache.get<T>(key);
    return value ?? null;
  }

  set<T>(key: string, value: T, ttl?: number): void {
    if (ttl) {
      this.cache.set(key, value, ttl);
      return;
    }
    this.cache.set(key, value);
  }

  clear(): void {
    this.cache.flushAll();
  }

  startAutoRefresh<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttl: number
  ): void {
    setInterval(async () => {
      try {
        logger.info(`[CACHE] REFRESH ${key}`);
        const data = await fetcher();
        this.set(key, data);
      } catch (error) {
        console.error(`[CACHE] ERROR REFRESH ${key}:`, JSON.stringify(error, null, 2));
        logger.error(`[CACHE] ERROR REFRESH ${key}`);
      }
    }, ttl);
  }
}