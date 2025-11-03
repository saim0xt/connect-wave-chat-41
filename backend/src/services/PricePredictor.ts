import { pool } from '../config/database.js';

export interface PricePrediction {
  predicted_price: number;
  confidence_score: number;
  recommendation: 'buy_now' | 'wait' | 'good_deal' | 'bad_deal';
  factors: {
    trend: string;
    seasonality: string;
    volatility: number;
    historical_low: number;
    historical_high: number;
    days_since_low: number;
  };
}

export class PricePredictor {
  /**
   * Predict future price trend using historical data
   */
  async predictPrice(itemId: string, daysAhead: number = 7): Promise<PricePrediction> {
    // Get price history
    const priceHistory = await this.getPriceHistory(itemId);
    
    if (priceHistory.length < 3) {
      // Not enough data for prediction
      return this.getDefaultPrediction(priceHistory[0]?.price || 0);
    }
    
    // Calculate statistics
    const prices = priceHistory.map(p => p.price);
    const currentPrice = prices[prices.length - 1];
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    // Calculate trend (simple linear regression)
    const trend = this.calculateTrend(priceHistory);
    
    // Calculate volatility (standard deviation)
    const volatility = this.calculateVolatility(prices, avgPrice);
    
    // Predict future price
    const predictedPrice = this.linearExtrapolation(priceHistory, daysAhead);
    
    // Calculate confidence score (0-1)
    const confidenceScore = this.calculateConfidence(priceHistory, volatility);
    
    // Determine recommendation
    const recommendation = this.getRecommendation(
      currentPrice,
      predictedPrice,
      minPrice,
      maxPrice,
      trend
    );
    
    // Find days since historical low
    const daysSinceLow = this.getDaysSincePrice(priceHistory, minPrice);
    
    return {
      predicted_price: Math.round(predictedPrice * 100) / 100,
      confidence_score: Math.round(confidenceScore * 10000) / 10000,
      recommendation,
      factors: {
        trend: trend > 0 ? 'increasing' : trend < 0 ? 'decreasing' : 'stable',
        seasonality: this.detectSeasonality(priceHistory),
        volatility: Math.round(volatility * 100) / 100,
        historical_low: minPrice,
        historical_high: maxPrice,
        days_since_low: daysSinceLow
      }
    };
  }
  
  /**
   * Detect if a discount is genuine or fake
   */
  async detectFakeDiscount(itemId: string): Promise<{
    is_genuine: boolean;
    authenticity_score: number;
    reason: string;
  }> {
    const priceHistory = await this.getPriceHistory(itemId, 90); // 90 days
    
    if (priceHistory.length < 7) {
      return {
        is_genuine: true,
        authenticity_score: 0.5,
        reason: 'Insufficient data to determine authenticity'
      };
    }
    
    const prices = priceHistory.map(p => p.price);
    const currentPrice = prices[prices.length - 1];
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const minPrice = Math.min(...prices);
    
    // Check if current price is actually lower than average
    const discountFromAvg = ((avgPrice - currentPrice) / avgPrice) * 100;
    
    // Check how long the price has been at this level
    const daysAtCurrentPrice = this.getDaysAtPrice(priceHistory, currentPrice, 5); // 5% tolerance
    
    // Fake discount indicators:
    // 1. Price is always at "discount" level (> 80% of time)
    // 2. Current price is close to average (< 10% discount)
    // 3. Price never goes above "original" price
    
    const timeAtCurrentLevel = (daysAtCurrentPrice / priceHistory.length) * 100;
    
    let is_genuine = true;
    let authenticity_score = 1.0;
    let reason = 'Price appears to be a genuine discount';
    
    if (timeAtCurrentLevel > 80) {
      is_genuine = false;
      authenticity_score = 0.2;
      reason = 'Price has been at this "discount" level for most of the tracking period';
    } else if (discountFromAvg < 10) {
      is_genuine = false;
      authenticity_score = 0.4;
      reason = 'Current price is close to historical average, not a significant discount';
    } else if (currentPrice === minPrice && timeAtCurrentLevel > 50) {
      is_genuine = false;
      authenticity_score = 0.3;
      reason = 'Price appears to be permanently set at this "discount" level';
    } else if (discountFromAvg > 30) {
      authenticity_score = 0.95;
      reason = 'Significant discount from historical average';
    } else if (discountFromAvg > 20) {
      authenticity_score = 0.85;
      reason = 'Good discount from historical average';
    } else {
      authenticity_score = 0.7;
      reason = 'Moderate discount from historical average';
    }
    
    return {
      is_genuine,
      authenticity_score: Math.round(authenticity_score * 10000) / 10000,
      reason
    };
  }
  
  /**
   * Get price history from database
   */
  private async getPriceHistory(itemId: string, days: number = 30): Promise<Array<{
    price: number;
    date: Date;
  }>> {
    const result = await pool.query(
      `SELECT price, scraped_at as date
       FROM price_history
       WHERE item_id = $1 AND scraped_at >= CURRENT_TIMESTAMP - INTERVAL '${days} days'
       ORDER BY scraped_at ASC`,
      [itemId]
    );
    
    return result.rows.map(row => ({
      price: parseFloat(row.price),
      date: new Date(row.date)
    }));
  }
  
  /**
   * Calculate price trend using linear regression
   */
  private calculateTrend(priceHistory: Array<{ price: number; date: Date }>): number {
    const n = priceHistory.length;
    if (n < 2) return 0;
    
    const xValues = priceHistory.map((_, i) => i);
    const yValues = priceHistory.map(p => p.price);
    
    const sumX = xValues.reduce((a, b) => a + b, 0);
    const sumY = yValues.reduce((a, b) => a + b, 0);
    const sumXY = xValues.reduce((sum, x, i) => sum + x * yValues[i], 0);
    const sumX2 = xValues.reduce((sum, x) => sum + x * x, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    
    return slope;
  }
  
  /**
   * Calculate price volatility (standard deviation)
   */
  private calculateVolatility(prices: number[], avgPrice: number): number {
    const squaredDiffs = prices.map(price => Math.pow(price - avgPrice, 2));
    const variance = squaredDiffs.reduce((a, b) => a + b, 0) / prices.length;
    return Math.sqrt(variance);
  }
  
  /**
   * Linear extrapolation for price prediction
   */
  private linearExtrapolation(
    priceHistory: Array<{ price: number; date: Date }>,
    daysAhead: number
  ): number {
    const trend = this.calculateTrend(priceHistory);
    const currentPrice = priceHistory[priceHistory.length - 1].price;
    
    // Simple linear prediction
    return currentPrice + (trend * daysAhead);
  }
  
  /**
   * Calculate confidence score based on data quality
   */
  private calculateConfidence(
    priceHistory: Array<{ price: number; date: Date }>,
    volatility: number
  ): number {
    const dataPoints = priceHistory.length;
    const avgPrice = priceHistory.reduce((sum, p) => sum + p.price, 0) / dataPoints;
    
    // More data points = higher confidence
    const dataConfidence = Math.min(dataPoints / 30, 1);
    
    // Lower volatility = higher confidence
    const volatilityRatio = volatility / avgPrice;
    const volatilityConfidence = Math.max(0, 1 - volatilityRatio);
    
    // Combined confidence
    return (dataConfidence * 0.6 + volatilityConfidence * 0.4);
  }
  
  /**
   * Get recommendation based on price analysis
   */
  private getRecommendation(
    currentPrice: number,
    predictedPrice: number,
    minPrice: number,
    maxPrice: number,
    trend: number
  ): 'buy_now' | 'wait' | 'good_deal' | 'bad_deal' {
    const priceRange = maxPrice - minPrice;
    const positionInRange = (currentPrice - minPrice) / priceRange;
    
    // If price is in bottom 25% of range
    if (positionInRange < 0.25) {
      return 'buy_now';
    }
    
    // If price is increasing and near historical low
    if (trend > 0 && positionInRange < 0.4) {
      return 'buy_now';
    }
    
    // If price is decreasing
    if (trend < -0.5) {
      return 'wait';
    }
    
    // If price is in middle range and stable
    if (positionInRange >= 0.25 && positionInRange <= 0.75 && Math.abs(trend) < 0.5) {
      return 'good_deal';
    }
    
    // If price is in top 25% of range
    if (positionInRange > 0.75) {
      return 'bad_deal';
    }
    
    return 'wait';
  }
  
  /**
   * Detect seasonality patterns
   */
  private detectSeasonality(priceHistory: Array<{ price: number; date: Date }>): string {
    if (priceHistory.length < 30) return 'unknown';
    
    // Simple seasonality detection based on day of week
    const dayPrices: { [key: number]: number[] } = {};
    
    priceHistory.forEach(({ price, date }) => {
      const day = date.getDay();
      if (!dayPrices[day]) dayPrices[day] = [];
      dayPrices[day].push(price);
    });
    
    // Calculate average price per day
    const dayAverages = Object.entries(dayPrices).map(([day, prices]) => ({
      day: parseInt(day),
      avg: prices.reduce((a, b) => a + b, 0) / prices.length
    }));
    
    if (dayAverages.length < 7) return 'insufficient_data';
    
    const maxAvg = Math.max(...dayAverages.map(d => d.avg));
    const minAvg = Math.min(...dayAverages.map(d => d.avg));
    const variance = maxAvg - minAvg;
    
    if (variance > maxAvg * 0.1) {
      return 'weekly_pattern_detected';
    }
    
    return 'no_clear_pattern';
  }
  
  /**
   * Get days since a specific price level
   */
  private getDaysSincePrice(
    priceHistory: Array<{ price: number; date: Date }>,
    targetPrice: number
  ): number {
    const lastOccurrence = priceHistory.findIndex(p => p.price === targetPrice);
    if (lastOccurrence === -1) return -1;
    
    const daysSince = Math.floor(
      (Date.now() - priceHistory[lastOccurrence].date.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    return daysSince;
  }
  
  /**
   * Get number of days price has been at current level
   */
  private getDaysAtPrice(
    priceHistory: Array<{ price: number; date: Date }>,
    targetPrice: number,
    tolerancePercent: number
  ): number {
    const tolerance = targetPrice * (tolerancePercent / 100);
    
    return priceHistory.filter(
      p => Math.abs(p.price - targetPrice) <= tolerance
    ).length;
  }
  
  /**
   * Default prediction when insufficient data
   */
  private getDefaultPrediction(currentPrice: number): PricePrediction {
    return {
      predicted_price: currentPrice,
      confidence_score: 0.3,
      recommendation: 'wait',
      factors: {
        trend: 'unknown',
        seasonality: 'insufficient_data',
        volatility: 0,
        historical_low: currentPrice,
        historical_high: currentPrice,
        days_since_low: 0
      }
    };
  }
}

export const pricePredictor = new PricePredictor();
