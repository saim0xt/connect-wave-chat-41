import { pool } from '../config/database.js';

const categories = [
  { name: 'SaaS & Software', slug: 'saas-software', icon: '💻', description: 'Cloud software and subscriptions' },
  { name: 'Online Courses', slug: 'online-courses', icon: '📚', description: 'Educational content and training' },
  { name: 'Domain Names', slug: 'domain-names', icon: '🌐', description: 'Web domains and hosting' },
  { name: 'Design Tools', slug: 'design-tools', icon: '🎨', description: 'Creative software and assets' },
  { name: 'Development Tools', slug: 'development-tools', icon: '⚙️', description: 'Developer tools and services' },
  { name: 'Marketing Tools', slug: 'marketing-tools', icon: '📊', description: 'Marketing and analytics platforms' },
  { name: 'Productivity', slug: 'productivity', icon: '✅', description: 'Productivity and collaboration tools' },
  { name: 'Cloud Storage', slug: 'cloud-storage', icon: '☁️', description: 'File storage and backup services' },
  { name: 'Security', slug: 'security', icon: '🔒', description: 'Security and privacy tools' },
  { name: 'Entertainment', slug: 'entertainment', icon: '🎬', description: 'Streaming and media services' },
];

export async function seedDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🌱 Starting database seeding...');
    
    await client.query('BEGIN');
    
    // Seed categories
    console.log('📦 Seeding categories...');
    for (const category of categories) {
      await client.query(
        `INSERT INTO categories (name, slug, icon, description) 
         VALUES ($1, $2, $3, $4) 
         ON CONFLICT (slug) DO NOTHING`,
        [category.name, category.slug, category.icon, category.description]
      );
    }
    
    await client.query('COMMIT');
    console.log('✅ Database seeding completed successfully!');
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Run seed if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
