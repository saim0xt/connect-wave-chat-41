import express from 'express';
import { z } from 'zod';
import { TrackedItemModel } from '../models/TrackedItem.js';
import { authenticate, AuthRequest, requireSubscription } from '../middleware/auth.js';
import { priceScraper } from '../services/PriceScraper.js';
import { pricePredictor } from '../services/PricePredictor.js';
import { subscriptionLimits } from '../middleware/rateLimiter.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all tracked items for user
router.get('/', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const { limit, offset, category_id, search } = req.query;
    
    const result = await TrackedItemModel.findByUser(req.user.id, {
      limit: limit ? parseInt(limit as string) : 50,
      offset: offset ? parseInt(offset as string) : 0,
      category_id: category_id as string,
      search: search as string
    });
    
    res.json(result);
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ error: 'Failed to get tracked items' });
  }
});

// Get single tracked item
router.get('/:id', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const item = await TrackedItemModel.findById(req.params.id, req.user.id);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    // Get price history
    const priceHistory = await TrackedItemModel.getPriceHistory(item.id, 30);
    
    // Get price prediction
    const prediction = await pricePredictor.predictPrice(item.id);
    
    // Check for fake discounts
    const discountAnalysis = await pricePredictor.detectFakeDiscount(item.id);
    
    res.json({
      item,
      priceHistory,
      prediction,
      discountAnalysis
    });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ error: 'Failed to get item' });
  }
});

// Track new item
router.post('/', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const schema = z.object({
      url: z.string().url(),
      alert_threshold: z.number().optional(),
      tracking_frequency: z.enum(['hourly', 'daily', 'weekly']).optional()
    });
    
    const data = schema.parse(req.body);
    
    // Check subscription limits
    const { items } = await TrackedItemModel.findByUser(req.user.id, { limit: 1 });
    const limits = subscriptionLimits[req.user.subscription_tier as keyof typeof subscriptionLimits];
    
    if (limits.tracked_items !== -1 && items.length >= limits.tracked_items) {
      return res.status(403).json({
        error: 'Tracked items limit reached',
        limit: limits.tracked_items,
        current: items.length,
        upgrade_required: true
      });
    }
    
    // Scrape product information
    const productInfo = await priceScraper.extractProductInfo(data.url);
    const priceInfo = await priceScraper.scrapePrice(data.url);
    
    if (!priceInfo || !productInfo) {
      return res.status(400).json({
        error: 'Could not extract product information from URL',
        details: 'Please ensure the URL is valid and accessible'
      });
    }
    
    // Create tracked item
    const item = await TrackedItemModel.create({
      user_id: req.user.id,
      url: data.url,
      product_name: productInfo.name,
      product_description: productInfo.description,
      product_image_url: productInfo.image,
      current_price: priceInfo.price,
      currency: priceInfo.currency,
      alert_threshold: data.alert_threshold,
      tracking_frequency: data.tracking_frequency
    });
    
    res.status(201).json({
      message: 'Item tracked successfully',
      item
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Track item error:', error);
    res.status(500).json({ error: 'Failed to track item' });
  }
});

// Update item settings
router.patch('/:id', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const schema = z.object({
      alert_threshold: z.number().optional(),
      alert_enabled: z.boolean().optional(),
      tracking_frequency: z.enum(['hourly', 'daily', 'weekly']).optional()
    });
    
    const data = schema.parse(req.body);
    
    const item = await TrackedItemModel.updateSettings(req.params.id, req.user.id, data);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json({
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// Delete tracked item
router.delete('/:id', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const success = await TrackedItemModel.delete(req.params.id, req.user.id);
    
    if (!success) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// Manually refresh price
router.post('/:id/refresh', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const item = await TrackedItemModel.findById(req.params.id, req.user.id);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    // Scrape current price
    const priceInfo = await priceScraper.scrapePrice(item.url);
    
    if (!priceInfo) {
      return res.status(400).json({ error: 'Failed to scrape price' });
    }
    
    // Update price
    const updatedItem = await TrackedItemModel.updatePrice(item.id, priceInfo.price, priceInfo.metadata);
    
    res.json({
      message: 'Price refreshed successfully',
      item: updatedItem,
      priceChange: priceInfo.price - item.current_price
    });
  } catch (error) {
    console.error('Refresh price error:', error);
    res.status(500).json({ error: 'Failed to refresh price' });
  }
});

// Get price history
router.get('/:id/history', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const { days } = req.query;
    const daysNum = days ? parseInt(days as string) : 30;
    
    const history = await TrackedItemModel.getPriceHistory(req.params.id, daysNum);
    
    res.json({ history });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to get price history' });
  }
});

// Get price prediction
router.get('/:id/prediction', async (req: AuthRequest, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    
    const { days } = req.query;
    const daysNum = days ? parseInt(days as string) : 7;
    
    const prediction = await pricePredictor.predictPrice(req.params.id, daysNum);
    
    res.json({ prediction });
  } catch (error) {
    console.error('Get prediction error:', error);
    res.status(500).json({ error: 'Failed to get prediction' });
  }
});

export default router;
