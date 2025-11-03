import rateLimit from 'express-rate-limit';
import { redisClient } from '../config/database.js';

// General API rate limiter
export const apiLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict rate limiter for auth endpoints
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many authentication attempts, please try again later.',
  skipSuccessfulRequests: true,
});

// Rate limiter for scraping requests
export const scrapeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 scraping requests per minute
  message: 'Too many scraping requests, please slow down.',
});

// Custom Redis-based rate limiter for per-user limits
export const createUserRateLimiter = (maxRequests: number, windowSeconds: number) => {
  return async (userId: string): Promise<boolean> => {
    const key = `rate_limit:${userId}`;
    
    try {
      const current = await redisClient.incr(key);
      
      if (current === 1) {
        await redisClient.expire(key, windowSeconds);
      }
      
      return current <= maxRequests;
    } catch (error) {
      console.error('Rate limiter error:', error);
      return true; // Fail open
    }
  };
};

// Subscription-based rate limits
export const subscriptionLimits = {
  free: {
    tracked_items: 10,
    api_requests_per_day: 100,
    scraping_frequency: 'daily'
  },
  pro: {
    tracked_items: -1, // unlimited
    api_requests_per_day: 1000,
    scraping_frequency: 'hourly'
  },
  business: {
    tracked_items: -1,
    api_requests_per_day: 10000,
    scraping_frequency: 'hourly'
  }
};
