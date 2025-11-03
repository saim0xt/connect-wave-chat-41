import { pool } from '../config/database.js';

export interface TrackedItem {
  id: string;
  user_id: string;
  url: string;
  domain: string;
  product_name: string;
  product_description?: string;
  product_image_url?: string;
  category_id?: string;
  current_price: number;
  currency: string;
  original_price?: number;
  discount_percentage?: number;
  alert_threshold?: number;
  alert_enabled: boolean;
  tracking_frequency: 'hourly' | 'daily' | 'weekly';
  last_checked_at?: Date;
  next_check_at?: Date;
  is_available: boolean;
  metadata: any;
  created_at: Date;
  updated_at: Date;
}

export class TrackedItemModel {
  static async create(data: {
    user_id: string;
    url: string;
    product_name: string;
    current_price: number;
    domain?: string;
    product_description?: string;
    product_image_url?: string;
    category_id?: string;
    currency?: string;
    alert_threshold?: number;
    tracking_frequency?: string;
  }): Promise<TrackedItem> {
    const domain = data.domain || new URL(data.url).hostname;
    const nextCheckAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
    
    const result = await pool.query(
      `INSERT INTO tracked_items (
        user_id, url, domain, product_name, product_description, product_image_url,
        category_id, current_price, currency, alert_threshold, tracking_frequency,
        next_check_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *`,
      [
        data.user_id,
        data.url,
        domain,
        data.product_name,
        data.product_description,
        data.product_image_url,
        data.category_id,
        data.current_price,
        data.currency || 'USD',
        data.alert_threshold,
        data.tracking_frequency || 'daily',
        nextCheckAt
      ]
    );
    
    // Add initial price history entry
    await pool.query(
      `INSERT INTO price_history (item_id, price, currency, source)
       VALUES ($1, $2, $3, $4)`,
      [result.rows[0].id, data.current_price, data.currency || 'USD', 'initial']
    );
    
    return result.rows[0];
  }
  
  static async findById(id: string, userId?: string): Promise<TrackedItem | null> {
    const query = userId
      ? 'SELECT * FROM tracked_items WHERE id = $1 AND user_id = $2'
      : 'SELECT * FROM tracked_items WHERE id = $1';
    
    const params = userId ? [id, userId] : [id];
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }
  
  static async findByUser(userId: string, options?: {
    limit?: number;
    offset?: number;
    category_id?: string;
    search?: string;
  }): Promise<{ items: TrackedItem[]; total: number }> {
    let query = `
      SELECT ti.*, c.name as category_name, c.icon as category_icon
      FROM tracked_items ti
      LEFT JOIN categories c ON ti.category_id = c.id
      WHERE ti.user_id = $1
    `;
    const params: any[] = [userId];
    let paramCount = 2;
    
    if (options?.category_id) {
      query += ` AND ti.category_id = $${paramCount++}`;
      params.push(options.category_id);
    }
    
    if (options?.search) {
      query += ` AND (ti.product_name ILIKE $${paramCount++} OR ti.product_description ILIKE $${paramCount++})`;
      params.push(`%${options.search}%`, `%${options.search}%`);
    }
    
    // Get total count
    const countResult = await pool.query(
      query.replace('SELECT ti.*, c.name as category_name, c.icon as category_icon', 'SELECT COUNT(*)'),
      params
    );
    const total = parseInt(countResult.rows[0].count);
    
    // Get paginated results
    query += ` ORDER BY ti.created_at DESC`;
    
    if (options?.limit) {
      query += ` LIMIT $${paramCount++}`;
      params.push(options.limit);
    }
    
    if (options?.offset) {
      query += ` OFFSET $${paramCount++}`;
      params.push(options.offset);
    }
    
    const result = await pool.query(query, params);
    
    return {
      items: result.rows,
      total
    };
  }
  
  static async updatePrice(
    itemId: string,
    newPrice: number,
    metadata?: any
  ): Promise<TrackedItem> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      // Get current item
      const itemResult = await client.query(
        'SELECT * FROM tracked_items WHERE id = $1',
        [itemId]
      );
      const item = itemResult.rows[0];
      
      // Calculate discount percentage
      const discountPercentage = item.original_price
        ? ((item.original_price - newPrice) / item.original_price) * 100
        : null;
      
      // Update tracked item
      const updateResult = await client.query(
        `UPDATE tracked_items 
         SET current_price = $1, 
             discount_percentage = $2,
             last_checked_at = CURRENT_TIMESTAMP,
             next_check_at = CURRENT_TIMESTAMP + INTERVAL '1 day'
         WHERE id = $3
         RETURNING *`,
        [newPrice, discountPercentage, itemId]
      );
      
      // Add price history entry
      await client.query(
        `INSERT INTO price_history (item_id, price, currency, metadata)
         VALUES ($1, $2, $3, $4)`,
        [itemId, newPrice, item.currency, JSON.stringify(metadata || {})]
      );
      
      // Check if alert should be triggered
      if (item.alert_enabled && item.alert_threshold && newPrice <= item.alert_threshold) {
        await client.query(
          `INSERT INTO price_alerts (user_id, item_id, alert_type, threshold_price, triggered_at)
           VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)`,
          [item.user_id, itemId, 'threshold', item.alert_threshold]
        );
      }
      
      await client.query('COMMIT');
      return updateResult.rows[0];
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  static async getPriceHistory(
    itemId: string,
    days: number = 30
  ): Promise<any[]> {
    const result = await pool.query(
      `SELECT price, currency, scraped_at
       FROM price_history
       WHERE item_id = $1 AND scraped_at >= CURRENT_TIMESTAMP - INTERVAL '${days} days'
       ORDER BY scraped_at ASC`,
      [itemId]
    );
    return result.rows;
  }
  
  static async delete(itemId: string, userId: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM tracked_items WHERE id = $1 AND user_id = $2 RETURNING id',
      [itemId, userId]
    );
    return result.rows.length > 0;
  }
  
  static async updateSettings(
    itemId: string,
    userId: string,
    data: {
      alert_threshold?: number;
      alert_enabled?: boolean;
      tracking_frequency?: string;
    }
  ): Promise<TrackedItem> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;
    
    if (data.alert_threshold !== undefined) {
      updates.push(`alert_threshold = $${paramCount++}`);
      values.push(data.alert_threshold);
    }
    if (data.alert_enabled !== undefined) {
      updates.push(`alert_enabled = $${paramCount++}`);
      values.push(data.alert_enabled);
    }
    if (data.tracking_frequency !== undefined) {
      updates.push(`tracking_frequency = $${paramCount++}`);
      values.push(data.tracking_frequency);
    }
    
    values.push(itemId, userId);
    
    const result = await pool.query(
      `UPDATE tracked_items 
       SET ${updates.join(', ')} 
       WHERE id = $${paramCount++} AND user_id = $${paramCount++}
       RETURNING *`,
      values
    );
    
    return result.rows[0];
  }
  
  static async getItemsDueForCheck(): Promise<TrackedItem[]> {
    const result = await pool.query(
      `SELECT * FROM tracked_items 
       WHERE next_check_at <= CURRENT_TIMESTAMP 
       AND is_available = TRUE
       ORDER BY next_check_at ASC
       LIMIT 100`
    );
    return result.rows;
  }
}
