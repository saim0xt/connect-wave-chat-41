import { pool } from '../config/database.js';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  email: string;
  password_hash?: string;
  full_name?: string;
  avatar_url?: string;
  subscription_tier: 'free' | 'pro' | 'business';
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  subscription_status: string;
  subscription_expires_at?: Date;
  email_verified: boolean;
  verification_token?: string;
  preferences: any;
  created_at: Date;
  updated_at: Date;
  last_login_at?: Date;
}

export class UserModel {
  static async create(data: {
    email: string;
    password: string;
    full_name?: string;
  }): Promise<User> {
    const password_hash = await bcrypt.hash(data.password, 10);
    const verification_token = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, full_name, verification_token)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, full_name, subscription_tier, email_verified, created_at`,
      [data.email, password_hash, data.full_name, verification_token]
    );
    
    return result.rows[0];
  }
  
  static async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0] || null;
  }
  
  static async findById(id: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }
  
  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
  
  static async updateLastLogin(userId: string): Promise<void> {
    await pool.query(
      'UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = $1',
      [userId]
    );
  }
  
  static async updateSubscription(
    userId: string,
    data: {
      subscription_tier: string;
      stripe_customer_id?: string;
      stripe_subscription_id?: string;
      subscription_status: string;
      subscription_expires_at?: Date;
    }
  ): Promise<User> {
    const result = await pool.query(
      `UPDATE users 
       SET subscription_tier = $1, 
           stripe_customer_id = $2, 
           stripe_subscription_id = $3,
           subscription_status = $4,
           subscription_expires_at = $5
       WHERE id = $6
       RETURNING *`,
      [
        data.subscription_tier,
        data.stripe_customer_id,
        data.stripe_subscription_id,
        data.subscription_status,
        data.subscription_expires_at,
        userId
      ]
    );
    return result.rows[0];
  }
  
  static async updateProfile(
    userId: string,
    data: { full_name?: string; avatar_url?: string; preferences?: any }
  ): Promise<User> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;
    
    if (data.full_name !== undefined) {
      updates.push(`full_name = $${paramCount++}`);
      values.push(data.full_name);
    }
    if (data.avatar_url !== undefined) {
      updates.push(`avatar_url = $${paramCount++}`);
      values.push(data.avatar_url);
    }
    if (data.preferences !== undefined) {
      updates.push(`preferences = $${paramCount++}`);
      values.push(JSON.stringify(data.preferences));
    }
    
    values.push(userId);
    
    const result = await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    
    return result.rows[0];
  }
  
  static async verifyEmail(token: string): Promise<boolean> {
    const result = await pool.query(
      `UPDATE users 
       SET email_verified = TRUE, verification_token = NULL 
       WHERE verification_token = $1
       RETURNING id`,
      [token]
    );
    return result.rows.length > 0;
  }
  
  static async getStats(userId: string): Promise<any> {
    const result = await pool.query(
      `SELECT 
        (SELECT COUNT(*) FROM tracked_items WHERE user_id = $1) as tracked_items_count,
        (SELECT COUNT(*) FROM user_subscriptions WHERE user_id = $1 AND status = 'active') as active_subscriptions_count,
        (SELECT COUNT(*) FROM price_alerts WHERE user_id = $1 AND is_read = FALSE) as unread_alerts_count,
        (SELECT COALESCE(SUM(amount), 0) FROM user_subscriptions WHERE user_id = $1 AND status = 'active' AND billing_cycle = 'monthly') as monthly_subscription_cost
      `,
      [userId]
    );
    return result.rows[0];
  }
}
