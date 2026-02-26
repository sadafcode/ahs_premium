-- ============================================
-- AHS E-COMMERCE - COMPLETE SUPABASE DATABASE
-- ============================================
-- Copy this ENTIRE script and paste in Supabase SQL Editor
-- Project: yekecfsigsdrbcfoivvk
-- ============================================

-- ============================================
-- 1. DROP EXISTING TABLES (Clean Setup)
-- ============================================
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS collections CASCADE;

-- ============================================
-- 2. CREATE COLLECTIONS TABLE
-- ============================================
CREATE TABLE collections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert 3 Main Collections
INSERT INTO collections (name) VALUES 
  ('Premium'),
  ('Men'),
  ('Women');

-- ============================================
-- 3. CREATE PRODUCTS TABLE
-- ============================================
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  
  product_name TEXT NOT NULL,
  product_detail TEXT,
  
  color TEXT NOT NULL,
  size TEXT NOT NULL,
  
  price NUMERIC NOT NULL CHECK (price >= 0),
  image_url TEXT,
  stock INTEGER DEFAULT 0 CHECK (stock >= 0),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- ============================================
-- 4. CREATE ORDERS TABLES
-- ============================================

-- Orders Table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  
  total_price NUMERIC NOT NULL CHECK (total_price >= 0),
  status TEXT DEFAULT 'pending',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Order Items Table
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  
  quantity INTEGER NOT NULL CHECK (quantity > 0)
);

-- ============================================
-- 5. CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_products_collection ON products(collection_id);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- ============================================
-- 6. ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 7. CREATE RLS POLICIES
-- ============================================

-- Collections: Everyone can view and manage
CREATE POLICY "Public view collections" ON collections FOR SELECT USING (true);
CREATE POLICY "Anyone can insert collections" ON collections FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update collections" ON collections FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete collections" ON collections FOR DELETE USING (true);

-- Products: Everyone can view and manage
CREATE POLICY "Public view products" ON products FOR SELECT USING (true);
CREATE POLICY "Anyone can insert products" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update products" ON products FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete products" ON products FOR DELETE USING (true);

-- Orders: Anyone can insert, everyone can view
CREATE POLICY "Anyone can insert orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Public view orders" ON orders FOR SELECT USING (true);
CREATE POLICY "Anyone can update orders" ON orders FOR UPDATE USING (true);

-- Order Items: Anyone can insert, everyone can view
CREATE POLICY "Anyone can insert order items" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Public view order items" ON order_items FOR SELECT USING (true);

-- ============================================
-- 8. ADD SAMPLE PRODUCTS
-- ============================================

DO $$
DECLARE
  premium_id UUID;
  men_id UUID;
  women_id UUID;
BEGIN
  -- Get collection IDs
  SELECT id INTO premium_id FROM collections WHERE name = 'Premium';
  SELECT id INTO men_id FROM collections WHERE name = 'Men';
  SELECT id INTO women_id FROM collections WHERE name = 'Women';

  -- Premium Collection (3 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (premium_id, 'Royal Cashmere Overcoat', 'Luxurious cashmere overcoat crafted from the finest Mongolian cashmere. A timeless piece for the distinguished gentleman.', 'Charcoal', 'L', 129900, '/img1.jpg', 50),
    (premium_id, 'Silk Evening Gown', 'Exquisite silk evening gown with hand-embroidered details. Perfect for galas and exclusive events.', 'Champagne', 'M', 249900, '/placeholder.svg', 25),
    (premium_id, 'Diamond-Cut Blazer', 'Precision-tailored blazer with diamond-cut lapels and gold-plated buttons.', 'Black', 'L', 89900, '/placeholder.svg', 40);

  -- Men's Collection (6 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (men_id, 'Heritage Wool Peacoat', 'Classic double-breasted peacoat in premium wool. Timeless style meets modern comfort.', 'Navy', 'XL', 54900, '/placeholder.svg', 60),
    (men_id, 'Merino Cable Knit Sweater', 'Luxurious merino wool sweater with classic cable knit pattern.', 'Cream', 'L', 28900, '/placeholder.svg', 80),
    (men_id, 'Alpine Down Jacket', 'Premium down jacket with water-resistant shell. Engineered for extreme warmth.', 'Black', 'XXL', 69900, '/placeholder.svg', 45),
    (men_id, 'Linen Resort Shirt', 'Breathable pure linen shirt perfect for warm summer days.', 'White', 'M', 18900, '/placeholder.svg', 100),
    (men_id, 'Premium Cotton Polo', 'Egyptian cotton polo with refined details and superior comfort.', 'Navy', 'L', 14900, '/placeholder.svg', 120),
    (men_id, 'Tailored Chino Shorts', 'Perfectly tailored chino shorts in premium stretch cotton.', 'Khaki', '32', 12900, '/placeholder.svg', 150);

  -- Women's Collection (6 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (women_id, 'Cashmere Wrap Coat', 'Elegant wrap coat in pure cashmere with a flattering silhouette.', 'Camel', 'M', 89900, '/placeholder.svg', 35),
    (women_id, 'Wool Turtleneck Dress', 'Sophisticated turtleneck dress in soft wool blend. Perfect for office to evening.', 'Charcoal', 'S', 44900, '/placeholder.svg', 50),
    (women_id, 'Velvet Evening Blazer', 'Luxurious velvet blazer with satin lapels. Statement piece for special occasions.', 'Emerald', 'M', 59900, '/placeholder.svg', 25),
    (women_id, 'Silk Maxi Dress', 'Flowing silk maxi dress with delicate floral print. Effortlessly elegant.', 'Ivory', 'M', 69900, '/placeholder.svg', 40),
    (women_id, 'Linen Palazzo Pants', 'Wide-leg linen pants with a high waist. Ultimate summer sophistication.', 'White', 'M', 24900, '/placeholder.svg', 70),
    (women_id, 'Cotton Broderie Blouse', 'Romantic broderie anglaise blouse in premium cotton.', 'White', 'S', 18900, '/placeholder.svg', 90);
END $$;

-- ============================================
-- 9. VERIFICATION QUERIES
-- ============================================

-- Check collections (should show 3)
SELECT 'Collections:' as info;
SELECT * FROM collections ORDER BY name;

-- Check products count by collection
SELECT 'Products by Collection:' as info;
SELECT 
  c.name as collection,
  COUNT(p.id) as product_count
FROM collections c
LEFT JOIN products p ON c.id = p.collection_id
GROUP BY c.name
ORDER BY c.name;

-- Check all products with collection names
SELECT 'All Products:' as info;
SELECT 
  p.product_name,
  c.name as collection,
  p.price,
  p.stock
FROM products p
JOIN collections c ON p.collection_id = c.id
ORDER BY c.name, p.product_name;

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- Your database is ready!
-- 
-- What you can do now:
-- 1. View products on website - Homepage will show all products
-- 2. Browse by collection - Click Premium/Men/Women
-- 3. Add products via Admin - Go to /admin → Products → Add Product
-- 4. Manage collections - Go to /admin → Collections
-- 5. View orders - When customer orders, check /admin → Orders
-- 
-- To add more products:
-- Method 1: Use Admin Panel (/admin)
-- Method 2: Insert directly in Supabase Table Editor
-- Method 3: Run INSERT query in SQL Editor
-- ============================================
