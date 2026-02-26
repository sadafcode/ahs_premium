-- ============================================
-- AHS E-COMMERCE - COMPLETE DATABASE SETUP
-- ============================================
-- ONLY FILE YOU NEED - Run this ONCE in Supabase SQL Editor
-- Project: yekecfsigsdrbcfoivvk
-- ============================================

-- 1. DROP EXISTING TABLES (if any)
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS collections CASCADE;

-- 2. CREATE COLLECTIONS TABLE
CREATE TABLE collections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert 3 Collections
INSERT INTO collections (name) VALUES 
  ('Premium'),
  ('Men'),
  ('Women');

-- 3. CREATE PRODUCTS TABLE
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

-- 4. CREATE ORDERS TABLES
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

CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  product_name TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0)
);

-- 5. CREATE INDEXES
CREATE INDEX idx_products_collection ON products(collection_id);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- 6. DISABLE THEN ENABLE RLS (Clean Slate)
ALTER TABLE collections DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE order_items DISABLE ROW LEVEL SECURITY;

ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 7. CREATE PERMISSIVE RLS POLICIES (Allow EVERYONE)
-- Collections
CREATE POLICY "public_all_collections" ON collections FOR ALL USING (true) WITH CHECK (true);

-- Products
CREATE POLICY "public_all_products" ON products FOR ALL USING (true) WITH CHECK (true);

-- Orders
CREATE POLICY "public_insert_orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "public_view_orders" ON orders FOR SELECT USING (true);
CREATE POLICY "public_update_orders" ON orders FOR UPDATE USING (true);

-- Order Items
CREATE POLICY "public_insert_order_items" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "public_view_order_items" ON order_items FOR SELECT USING (true);

-- 8. ADD SAMPLE PRODUCTS
DO $$
DECLARE
  premium_id UUID;
  men_id UUID;
  women_id UUID;
BEGIN
  SELECT id INTO premium_id FROM collections WHERE name = 'Premium';
  SELECT id INTO men_id FROM collections WHERE name = 'Men';
  SELECT id INTO women_id FROM collections WHERE name = 'Women';

  -- Premium (3 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (premium_id, 'Royal Cashmere Overcoat', 'Luxurious cashmere overcoat', 'Charcoal', 'L', 129900, '/img1.jpg', 50),
    (premium_id, 'Silk Evening Gown', 'Exquisite silk evening gown', 'Champagne', 'M', 249900, '/placeholder.svg', 25),
    (premium_id, 'Diamond-Cut Blazer', 'Precision-tailored blazer', 'Black', 'L', 89900, '/placeholder.svg', 40);

  -- Men (6 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (men_id, 'Heritage Wool Peacoat', 'Classic double-breasted peacoat', 'Navy', 'XL', 54900, '/placeholder.svg', 60),
    (men_id, 'Merino Cable Knit Sweater', 'Luxurious merino wool sweater', 'Cream', 'L', 28900, '/placeholder.svg', 80),
    (men_id, 'Alpine Down Jacket', 'Premium down jacket', 'Black', 'XXL', 69900, '/placeholder.svg', 45),
    (men_id, 'Linen Resort Shirt', 'Breathable pure linen shirt', 'White', 'M', 18900, '/placeholder.svg', 100),
    (men_id, 'Premium Cotton Polo', 'Egyptian cotton polo', 'Navy', 'L', 14900, '/placeholder.svg', 120),
    (men_id, 'Tailored Chino Shorts', 'Perfectly tailored chino shorts', 'Khaki', '32', 12900, '/placeholder.svg', 150);

  -- Women (6 products)
  INSERT INTO products (collection_id, product_name, product_detail, color, size, price, image_url, stock) VALUES
    (women_id, 'Cashmere Wrap Coat', 'Elegant wrap coat', 'Camel', 'M', 89900, '/placeholder.svg', 35),
    (women_id, 'Wool Turtleneck Dress', 'Sophisticated turtleneck dress', 'Charcoal', 'S', 44900, '/placeholder.svg', 50),
    (women_id, 'Velvet Evening Blazer', 'Luxurious velvet blazer', 'Emerald', 'M', 59900, '/placeholder.svg', 25),
    (women_id, 'Silk Maxi Dress', 'Flowing silk maxi dress', 'Ivory', 'M', 69900, '/placeholder.svg', 40),
    (women_id, 'Linen Palazzo Pants', 'Wide-leg linen pants', 'White', 'M', 24900, '/placeholder.svg', 70),
    (women_id, 'Cotton Broderie Blouse', 'Romantic broderie blouse', 'White', 'S', 18900, '/placeholder.svg', 90);
END $$;

-- ============================================
-- VERIFICATION - Run these to check
-- ============================================
SELECT '=== COLLECTIONS ===' as info;
SELECT * FROM collections;

SELECT '=== PRODUCTS COUNT ===' as info;
SELECT c.name, COUNT(p.id) as products
FROM collections c
LEFT JOIN products p ON c.id = p.collection_id
GROUP BY c.name;

SELECT '=== SETUP COMPLETE! ===' as status;
