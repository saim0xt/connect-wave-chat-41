import puppeteer, { Browser, Page } from 'puppeteer';
import * as cheerio from 'cheerio';
import axios from 'axios';
import Tesseract from 'tesseract.js';

export interface ScrapedPrice {
  price: number;
  currency: string;
  originalPrice?: number;
  discountPercentage?: number;
  isAvailable: boolean;
  productName?: string;
  productImage?: string;
  metadata?: any;
}

export class PriceScraper {
  private browser: Browser | null = null;
  
  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--disable-gpu'
        ]
      });
    }
  }
  
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
  
  /**
   * Main scraping method - tries multiple strategies
   */
  async scrapePrice(url: string): Promise<ScrapedPrice> {
    await this.initialize();
    
    try {
      // Strategy 1: Try DOM parsing with Puppeteer
      const domResult = await this.scrapePriceWithDOM(url);
      if (domResult) return domResult;
      
      // Strategy 2: Try static HTML parsing
      const staticResult = await this.scrapePriceWithStatic(url);
      if (staticResult) return staticResult;
      
      // Strategy 3: Try common selectors
      const commonResult = await this.scrapePriceWithCommonSelectors(url);
      if (commonResult) return commonResult;
      
      throw new Error('Could not extract price from page');
      
    } catch (error) {
      console.error('Price scraping error:', error);
      throw error;
    }
  }
  
  /**
   * Strategy 1: DOM parsing with Puppeteer
   */
  private async scrapePriceWithDOM(url: string): Promise<ScrapedPrice | null> {
    if (!this.browser) return null;
    
    const page = await this.browser.newPage();
    
    try {
      await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      );
      
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      
      // Wait for potential dynamic content
      await page.waitForTimeout(2000);
      
      // Extract price using various selectors
      const priceData = await page.evaluate(() => {
        const priceSelectors = [
          '[data-price]',
          '[itemprop="price"]',
          '.price',
          '.product-price',
          '.current-price',
          '#price',
          '[class*="price"]',
          '[id*="price"]'
        ];
        
        for (const selector of priceSelectors) {
          const element = document.querySelector(selector);
          if (element) {
            const text = element.textContent || element.getAttribute('content') || '';
            const priceMatch = text.match(/[\$€£¥]?\s*(\d+[,.]?\d*\.?\d*)/);
            if (priceMatch) {
              return {
                price: parseFloat(priceMatch[1].replace(',', '')),
                currency: text.includes('$') ? 'USD' : text.includes('€') ? 'EUR' : 'USD',
                text: text
              };
            }
          }
        }
        return null;
      });
      
      if (priceData) {
        return {
          price: priceData.price,
          currency: priceData.currency,
          isAvailable: true,
          metadata: { method: 'dom', selector: 'multiple' }
        };
      }
      
      return null;
      
    } catch (error) {
      console.error('DOM scraping error:', error);
      return null;
    } finally {
      await page.close();
    }
  }
  
  /**
   * Strategy 2: Static HTML parsing with Cheerio
   */
  private async scrapePriceWithStatic(url: string): Promise<ScrapedPrice | null> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });
      
      const $ = cheerio.load(response.data);
      
      // Try common price selectors
      const priceSelectors = [
        '[data-price]',
        '[itemprop="price"]',
        '.price',
        '.product-price',
        '.current-price',
        '#price'
      ];
      
      for (const selector of priceSelectors) {
        const element = $(selector).first();
        if (element.length) {
          const text = element.text() || element.attr('content') || '';
          const priceMatch = text.match(/[\$€£¥]?\s*(\d+[,.]?\d*\.?\d*)/);
          if (priceMatch) {
            return {
              price: parseFloat(priceMatch[1].replace(',', '')),
              currency: text.includes('$') ? 'USD' : text.includes('€') ? 'EUR' : 'USD',
              isAvailable: true,
              metadata: { method: 'static', selector }
            };
          }
        }
      }
      
      return null;
      
    } catch (error) {
      console.error('Static scraping error:', error);
      return null;
    }
  }
  
  /**
   * Strategy 3: Domain-specific selectors
   */
  private async scrapePriceWithCommonSelectors(url: string): Promise<ScrapedPrice | null> {
    const domain = new URL(url).hostname;
    
    // Domain-specific selectors
    const domainSelectors: Record<string, string[]> = {
      'amazon.com': ['.a-price-whole', '#priceblock_ourprice', '.a-offscreen'],
      'udemy.com': ['[data-purpose="course-price-text"]', '.price-text--price-part'],
      'coursera.org': ['.rc-ProductPrice', '.product-price'],
      'namecheap.com': ['.gb-cart-price', '.price'],
      'godaddy.com': ['.price', '[data-cy="price"]'],
      'stripe.com': ['.PricingTable-price'],
      'github.com': ['.price-label'],
    };
    
    const selectors = domainSelectors[domain];
    if (!selectors) return null;
    
    if (!this.browser) return null;
    const page = await this.browser.newPage();
    
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      
      for (const selector of selectors) {
        try {
          await page.waitForSelector(selector, { timeout: 5000 });
          const priceText = await page.$eval(selector, el => el.textContent || '');
          const priceMatch = priceText.match(/[\$€£¥]?\s*(\d+[,.]?\d*\.?\d*)/);
          
          if (priceMatch) {
            return {
              price: parseFloat(priceMatch[1].replace(',', '')),
              currency: priceText.includes('$') ? 'USD' : 'USD',
              isAvailable: true,
              metadata: { method: 'domain-specific', selector, domain }
            };
          }
        } catch (e) {
          continue;
        }
      }
      
      return null;
      
    } catch (error) {
      console.error('Domain-specific scraping error:', error);
      return null;
    } finally {
      await page.close();
    }
  }
  
  /**
   * Extract product information
   */
  async extractProductInfo(url: string): Promise<{
    name: string;
    description?: string;
    image?: string;
    category?: string;
  } | null> {
    if (!this.browser) await this.initialize();
    if (!this.browser) return null;
    
    const page = await this.browser.newPage();
    
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      
      const productInfo = await page.evaluate(() => {
        // Try to extract product name
        const nameSelectors = [
          'h1',
          '[itemprop="name"]',
          '.product-title',
          '.product-name',
          '#productTitle'
        ];
        
        let name = '';
        for (const selector of nameSelectors) {
          const element = document.querySelector(selector);
          if (element?.textContent) {
            name = element.textContent.trim();
            break;
          }
        }
        
        // Try to extract description
        const descSelectors = [
          '[itemprop="description"]',
          '.product-description',
          'meta[name="description"]'
        ];
        
        let description = '';
        for (const selector of descSelectors) {
          const element = document.querySelector(selector);
          if (element) {
            description = element.textContent || element.getAttribute('content') || '';
            if (description) break;
          }
        }
        
        // Try to extract image
        const imageSelectors = [
          '[itemprop="image"]',
          '.product-image img',
          '#landingImage',
          'meta[property="og:image"]'
        ];
        
        let image = '';
        for (const selector of imageSelectors) {
          const element = document.querySelector(selector);
          if (element) {
            image = element.getAttribute('src') || element.getAttribute('content') || '';
            if (image) break;
          }
        }
        
        return { name, description, image };
      });
      
      return productInfo.name ? productInfo : null;
      
    } catch (error) {
      console.error('Product info extraction error:', error);
      return null;
    } finally {
      await page.close();
    }
  }
  
  /**
   * OCR-based price extraction (fallback for images)
   */
  async extractPriceFromImage(imageUrl: string): Promise<number | null> {
    try {
      const { data: { text } } = await Tesseract.recognize(imageUrl, 'eng');
      const priceMatch = text.match(/[\$€£¥]?\s*(\d+[,.]?\d*\.?\d*)/);
      
      if (priceMatch) {
        return parseFloat(priceMatch[1].replace(',', ''));
      }
      
      return null;
    } catch (error) {
      console.error('OCR extraction error:', error);
      return null;
    }
  }
}

// Singleton instance
export const priceScraper = new PriceScraper();
