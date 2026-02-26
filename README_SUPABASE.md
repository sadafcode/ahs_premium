# ✅ AHS E-Commerce - Supabase Setup

## ONLY 1 STEP - Run This SQL File

### **File:** `database.sql`

---

## 📋 HOW TO RUN:

1. **Open Supabase Dashboard:**
   - https://supabase.com/dashboard/project/yekecfsigsdrbcfoivvk

2. **Go to SQL Editor:**
   - Click **"SQL Editor"** in left sidebar
   - Click **"New Query"**

3. **Copy & Paste:**
   - Open `database.sql` file
   - Copy ENTIRE content (Ctrl+A, Ctrl+C)
   - Paste in SQL Editor (Ctrl+V)

4. **Run:**
   - Click **"Run"** button
   - Wait for green tick ✅

---

## ✅ VERIFY:

After running, you should see:
- **3 Collections:** Premium, Men, Women
- **15 Products:** 3 Premium + 6 Men + 6 Women
- **RLS Policies:** All set to "public"

---

## 🚀 TEST WEBSITE:

```bash
npm run dev
```

1. Homepage - See all products ✅
2. Collections - See 3 categories ✅
3. Add to Cart - Works ✅
4. Checkout - Order saves to Supabase ✅

---

## 📊 WHAT'S IN DATABASE:

```
collections (3)
├── Premium
├── Men
└── Women

products (15)
├── Premium: 3 products
├── Men: 6 products
└── Women: 6 products

orders (when customer orders)
order_items (order details)
```

---

## 🎉 THAT'S IT!

**Only ONE file to run: `database.sql`**

Everything else is already configured in the code!
