// src/pages/Admin.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package, Users, ShoppingCart, TrendingUp, Plus, Edit2, Trash2,
  Search, LayoutDashboard, Settings, LogOut, Eye, Folder
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  useAllProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  useCollections,
  useCreateCollection,
  useDeleteCollection,
  useOrders,
  useUpdateOrderStatus,
} from '@/hooks/useSupabase';

interface ProductColor {
  name: string;
  hex: string;
}

interface AdminProduct {
  id: string;
  name: string;
  category: 'premium' | 'men' | 'women';
  season: 'winter' | 'summer' | 'all';
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  featured: boolean;
  collection?: 'premium' | 'men' | 'women';
}

interface OrderItem {
  product: {
    id: string;
    name: string;
    images: string[];
    price: number;
  };
  size: string;
  color: string;
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: OrderItem[];
  shippingMethod: 'standard' | 'express';
  paymentMethod: 'credit_card' | 'paypal';
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

interface Collection {
  id: string;
  name: string;
  description: string;
  path: string;
}

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Supabase hooks
  const { data: supabaseProducts, isLoading: productsLoading } = useAllProducts();
  const { data: supabaseCollections, isLoading: collectionsLoading } = useCollections();
  const { data: supabaseOrders, isLoading: ordersLoading } = useOrders();
  
  // Mutations
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const createCollection = useCreateCollection();
  const deleteCollection = useDeleteCollection();
  const updateOrderStatus = useUpdateOrderStatus();

  const [orders, setOrders] = useState<Order[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);

  // Convert Supabase data to Admin format
  const adminProducts: AdminProduct[] = (supabaseProducts || []).map(p => ({
    id: p.id,
    name: p.product_name,
    category: 'premium' as 'premium' | 'men' | 'women',
    season: 'all' as 'winter' | 'summer' | 'all',
    price: p.price,
    originalPrice: undefined,
    description: p.product_detail || '',
    details: p.product_detail ? [p.product_detail] : [],
    images: p.image_url ? [p.image_url] : [],
    sizes: p.size ? [p.size] : [],
    colors: p.color ? [{ name: p.color, hex: '#000000' }] : [],
    inStock: p.stock > 0,
    featured: false,
    collection: 'premium' as 'premium' | 'men' | 'women',
  }));

  const adminCollections: Collection[] = (supabaseCollections || []).map(c => ({
    id: c.id,
    name: c.name,
    description: `${c.name}'s Collection`,
    path: `/collections/${c.name.toLowerCase()}`,
  }));

  const adminOrders: Order[] = (supabaseOrders || []).map(o => ({
    id: o.id,
    date: o.created_at || new Date().toISOString(),
    customer: {
      name: o.user_name,
      email: o.user_email,
      phone: '',
      address: o.address,
    },
    items: (o.order_items || []).map(item => ({
      product: { id: item.product_id, name: '', images: [], price: 0 },
      size: '',
      color: '',
      quantity: item.quantity,
    })),
    shippingMethod: 'standard' as 'standard' | 'express',
    paymentMethod: 'cash_on_delivery' as 'credit_card' | 'paypal',
    subtotal: o.total_price,
    shipping: 0,
    tax: 0,
    total: o.total_price,
    status: o.status as 'Processing' | 'Shipped' | 'Delivered',
  }));

  // Use Supabase data or fallback to state
  const productsToUse = adminProducts.length > 0 ? adminProducts : products;
  const collectionsToUse = adminCollections.length > 0 ? adminCollections : collections;
  const ordersToUse = adminOrders.length > 0 ? adminOrders : orders;
  const [isAddCollectionOpen, setIsAddCollectionOpen] = useState(false);
  const [isEditCollectionOpen, setIsEditCollectionOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isEditProductOpen, setIsEditProductOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [editingProduct, setEditingProduct] = useState<AdminProduct & {
    imagesInput?: string;
    sizesInput?: string;
    colorsInput?: string;
    detailsInput?: string;
    originalPriceInput?: string;
  } | null>(null);

  // Form states
  const [newCollection, setNewCollection] = useState({ name: '', description: '', path: '' });
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'premium' as 'premium' | 'men' | 'women',
    season: 'all' as 'winter' | 'summer' | 'all',
    price: 0,
    originalPrice: 0,
    description: '',
    details: '',
    images: '',
    sizes: '',
    colors: '',
    inStock: true,
    featured: false
  });

  const filteredProducts = productsToUse.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.season.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOrders = orders.filter(o => 
    o.id.includes(searchQuery) || 
    o.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCollections = collections.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalCustomers = new Set(orders.map(o => o.customer.email)).size;

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package, change: '+12%' },
    { label: 'Total Orders', value: totalOrders, icon: ShoppingCart, change: '+8%' },
    { label: 'Customers', value: totalCustomers, icon: Users, change: '+15%' },
    { label: 'Revenue', value: `PKR ${totalRevenue.toLocaleString()}`, icon: TrendingUp, change: '+23%' },
  ];

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'collections', label: 'Collections', icon: Folder },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Handlers
  const handleDeleteOrder = (id: string) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const handleAddCollection = () => {
    const id = newCollection.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const collection: Collection = { ...newCollection, id };
    const updated = [...collections, collection];
    setCollections(updated);
    localStorage.setItem('collections', JSON.stringify(updated));
    setNewCollection({ name: '', description: '', path: '' });
    setIsAddCollectionOpen(false);
  };

  const handleUpdateCollection = () => {
    if (!editingCollection) return;
    const updated = collections.map(c => c.id === editingCollection.id ? editingCollection : c);
    setCollections(updated);
    localStorage.setItem('collections', JSON.stringify(updated));
    setEditingCollection(null);
    setIsEditCollectionOpen(false);
  };

  const handleDeleteCollection = (id: string) => {
    const updated = collections.filter(c => c.id !== id);
    setCollections(updated);
    localStorage.setItem('collections', JSON.stringify(updated));
  };

  const handleAddProduct = async () => {
    try {
      const collection = supabaseCollections?.find(c => c.name.toLowerCase() === newProduct.category);
      
      await createProduct.mutateAsync({
        collection_id: collection?.id || '',
        product_name: newProduct.name,
        product_detail: newProduct.description,
        color: 'Default',
        size: 'M',
        price: Number(newProduct.price),
        image_url: newProduct.images.split(',')[0]?.trim() || '/placeholder.svg',
        stock: newProduct.inStock ? 100 : 0,
      });

      setNewProduct({
        name: '',
        category: 'premium',
        season: 'all',
        price: 0,
        originalPrice: 0,
        description: '',
        details: '',
        images: '',
        sizes: '',
        colors: '',
        inStock: true,
        featured: false
      });
      setIsAddProductOpen(false);
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;
    const images = editingProduct.imagesInput?.trim()
      ? editingProduct.imagesInput.split(',').map((img: string) => img.trim())
      : editingProduct.images;
    const sizes = editingProduct.sizesInput?.trim()
      ? editingProduct.sizesInput.split(',').map((s: string) => s.trim())
      : editingProduct.sizes;

    let colors = editingProduct.colors;
    if (editingProduct.colorsInput?.trim()) {
      colors = editingProduct.colorsInput.split(',').map((colorStr: string) => {
        const [name, hex] = colorStr.split(':');
        return { name: name?.trim() || 'Unknown', hex: hex?.trim() || '#000000' };
      });
    }

    const details = editingProduct.detailsInput?.trim()
      ? editingProduct.detailsInput.split('\n').map((d: string) => d.trim()).filter(d => d)
      : editingProduct.details;

    const updatedProduct: AdminProduct = {
      id: editingProduct.id,
      name: editingProduct.name,
      category: editingProduct.category,
      season: editingProduct.season,
      price: Number(editingProduct.price),
      originalPrice: editingProduct.originalPriceInput && Number(editingProduct.originalPriceInput) > 0
        ? Number(editingProduct.originalPriceInput)
        : undefined,
      images,
      inStock: editingProduct.inStock,
      description: editingProduct.description,
      details,
      sizes,
      colors,
      featured: editingProduct.featured,
      collection: editingProduct.category === 'men' ? 'men' : editingProduct.category === 'women' ? 'women' : 'premium'
    };

    const updated = products.map(p => p.id === editingProduct.id ? updatedProduct : p);
    setProducts(updated);
    localStorage.setItem('products', JSON.stringify(updated));
    setEditingProduct(null);
    setIsEditProductOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('products', JSON.stringify(updated));
  };

  const openEditProduct = (product: AdminProduct) => {
    setEditingProduct({
      ...product,
      imagesInput: product.images.join(', '),
      sizesInput: product.sizes.join(', '),
      colorsInput: product.colors.map(c => `${c.name}:${c.hex}`).join(', '),
      detailsInput: product.details.join('\n'),
      originalPriceInput: product.originalPrice?.toString() || ''
    });
    setIsEditProductOpen(true);
  };

  const openEditCollection = (collection: Collection) => {
    setEditingCollection(collection);
    setIsEditCollectionOpen(true);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden lg:flex flex-col">
        <div className="p-6 border-b border-border">
          <Link to="/" className="font-display text-xl font-semibold text-gradient-gold">
            AHS Admin
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-body transition-all",
                activeTab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start gap-3">
              <LogOut className="h-5 w-5" />
              Back to Store
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-card border-b border-border p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="font-display text-2xl">
                {sidebarItems.find(item => item.id === activeTab)?.label}
              </h1>
              <p className="text-sm text-muted-foreground">Welcome back, Admin</p>
            </div>
            <Link to="/" className="lg:hidden">
              <Button variant="outline" size="sm">Back to Store</Button>
            </Link>
          </div>
        </header>

        <div className="p-6">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-card border border-border rounded-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className="h-8 w-8 text-primary" />
                      <span className="text-xs text-green-500 font-medium">{stat.change}</span>
                    </div>
                    <p className="font-display text-2xl mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-sm">
                <div className="p-6 border-b border-border">
                  <h2 className="font-display text-xl">Recent Orders</h2>
                </div>
                <div className="p-6">
                  {recentOrders.length === 0 ? (
                    <p className="text-center text-muted-foreground">No recent orders</p>
                  ) : (
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="font-medium">Order #{order.id.slice(-4)}</p>
                              <p className="text-sm text-muted-foreground">{order.customer.name}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-primary">PKR {order.total.toFixed(2)}</p>
                            <p className="text-sm text-muted-foreground">{order.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                  <DialogTrigger asChild>
                    <Button variant="hero" size="sm">
                      <Plus className="h-4 w-4 mr-2" /> Add Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
                    <DialogHeader><DialogTitle>Add New Product</DialogTitle></DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Name *</Label>
                        <Input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label>Category *</Label>
                          <Select value={newProduct.category} onValueChange={v => setNewProduct(p => ({ ...p, category: v as 'premium' | 'men' | 'women' }))}>
                            <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="premium">Premium</SelectItem>
                              <SelectItem value="men">Men</SelectItem>
                              <SelectItem value="women">Women</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Season *</Label>
                          <Select value={newProduct.season} onValueChange={v => setNewProduct(p => ({ ...p, season: v as 'winter' | 'summer' | 'all' }))}>
                            <SelectTrigger><SelectValue placeholder="Select season" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="winter">Winter</SelectItem>
                              <SelectItem value="summer">Summer</SelectItem>
                              <SelectItem value="all">All Seasons</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label>Price (PKR) *</Label>
                          <Input type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Original Price (PKR)</Label>
                          <Input type="number" min="0" step="0.01" value={newProduct.originalPrice} onChange={e => setNewProduct(p => ({ ...p, originalPrice: parseFloat(e.target.value) || 0 }))} />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label>Description *</Label>
                        <Textarea rows={3} value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))} />
                      </div>
                      <div className="grid gap-2">
                        <Label>Details (one per line) *</Label>
                        <Textarea rows={3} placeholder="Each detail on a new line" value={newProduct.details} onChange={e => setNewProduct(p => ({ ...p, details: e.target.value }))} />
                      </div>
                      <div className="grid gap-2">
                        <Label>Sizes (comma-separated) *</Label>
                        <Textarea rows={2} placeholder="S, M, L, XL" value={newProduct.sizes} onChange={e => setNewProduct(p => ({ ...p, sizes: e.target.value }))} />
                      </div>
                      <div className="grid gap-2">
                        <Label>Colors (format: ColorName:#HEXCODE, comma-separated) *</Label>
                        <Textarea rows={2} placeholder="Black:#000000, White:#FFFFFF, Red:#FF0000" value={newProduct.colors} onChange={e => setNewProduct(p => ({ ...p, colors: e.target.value }))} />
                        <p className="text-xs text-muted-foreground">Format: Color Name followed by colon and HEX code</p>
                      </div>
                      <div className="grid gap-2">
                        <Label>Image URLs (comma-separated) *</Label>
                        <Textarea rows={2} placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg" value={newProduct.images} onChange={e => setNewProduct(p => ({ ...p, images: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <Switch checked={newProduct.inStock} onCheckedChange={c => setNewProduct(p => ({ ...p, inStock: c }))} />
                          <Label>In Stock</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch checked={newProduct.featured} onCheckedChange={c => setNewProduct(p => ({ ...p, featured: c }))} />
                          <Label>Featured</Label>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleAddProduct}>Save Product</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Products Table */}
              <div className="bg-card border border-border rounded-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Product</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Category</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Season</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Price</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Stock</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Featured</th>
                        <th className="text-right p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map(product => (
                        <tr key={product.id} className="border-b border-border hover:bg-secondary/30">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-charcoal rounded-sm overflow-hidden shrink-0">
                                <img src={product.images[0] || '/placeholder.jpg'} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <span className="font-medium">{product.name}</span>
                                <p className="text-xs text-muted-foreground">{product.colors.length} colors</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 capitalize text-muted-foreground">{product.category}</td>
                          <td className="p-4 capitalize text-muted-foreground">{product.season}</td>
                          <td className="p-4">
                            <div>
                              <p className="text-primary font-medium">PKR {product.price.toFixed(2)}</p>
                              {product.originalPrice && (
                                <p className="text-xs text-muted-foreground line-through">PKR {product.originalPrice.toFixed(2)}</p>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={cn("px-2 py-1 text-xs rounded-sm", product.inStock ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={cn("px-2 py-1 text-xs rounded-sm", product.featured ? "bg-amber-500/10 text-amber-500" : "bg-gray-500/10 text-gray-500")}>
                              {product.featured ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-end gap-2">
                              <Dialog open={isEditProductOpen} onOpenChange={(open) => { setIsEditProductOpen(open); if (!open) setEditingProduct(null); }}>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => openEditProduct(product)}>
                                    <Edit2 className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
                                  <DialogHeader><DialogTitle>Edit Product</DialogTitle></DialogHeader>
                                  {editingProduct && (
                                    <div className="grid gap-4 py-4">
                                      <div className="grid gap-2">
                                        <Label>Name *</Label>
                                        <Input value={editingProduct.name} onChange={e => setEditingProduct(p => p ? { ...p, name: e.target.value } : null)} />
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                          <Label>Category *</Label>
                                          <Select value={editingProduct.category} onValueChange={v => setEditingProduct(p => p ? { ...p, category: v as 'premium' | 'men' | 'women' } : null)}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="premium">Premium</SelectItem>
                                              <SelectItem value="men">Men</SelectItem>
                                              <SelectItem value="women">Women</SelectItem>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                        <div className="grid gap-2">
                                          <Label>Season *</Label>
                                          <Select value={editingProduct.season} onValueChange={v => setEditingProduct(p => p ? { ...p, season: v as 'winter' | 'summer' | 'all' } : null)}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="winter">Winter</SelectItem>
                                              <SelectItem value="summer">Summer</SelectItem>
                                              <SelectItem value="all">All Seasons</SelectItem>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                          <Label>Price (PKR) *</Label>
                                          <Input type="number" min="0" step="0.01" value={editingProduct.price} onChange={e => setEditingProduct(p => p ? { ...p, price: parseFloat(e.target.value) || 0 } : null)} />
                                        </div>
                                        <div className="grid gap-2">
                                          <Label>Original Price (PKR)</Label>
                                          <Input type="number" min="0" step="0.01" value={editingProduct.originalPriceInput || ''} onChange={e => setEditingProduct(p => p ? { ...p, originalPriceInput: e.target.value } : null)} />
                                        </div>
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Description *</Label>
                                        <Textarea rows={3} value={editingProduct.description} onChange={e => setEditingProduct(p => p ? { ...p, description: e.target.value } : null)} />
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Details (one per line) *</Label>
                                        <Textarea rows={3} value={editingProduct.detailsInput || ''} onChange={e => setEditingProduct(p => p ? { ...p, detailsInput: e.target.value } : null)} />
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Sizes (comma-separated) *</Label>
                                        <Textarea rows={2} value={editingProduct.sizesInput || ''} onChange={e => setEditingProduct(p => p ? { ...p, sizesInput: e.target.value } : null)} />
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Colors (format: ColorName:#HEXCODE, comma-separated) *</Label>
                                        <Textarea rows={2} value={editingProduct.colorsInput || ''} onChange={e => setEditingProduct(p => p ? { ...p, colorsInput: e.target.value } : null)} />
                                        <p className="text-xs text-muted-foreground">Format: Color Name followed by colon and HEX code</p>
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Image URLs (comma-separated) *</Label>
                                        <Textarea rows={2} value={editingProduct.imagesInput || ''} onChange={e => setEditingProduct(p => p ? { ...p, imagesInput: e.target.value } : null)} />
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2">
                                          <Switch checked={editingProduct.inStock} onCheckedChange={c => setEditingProduct(p => p ? { ...p, inStock: c } : null)} />
                                          <Label>In Stock</Label>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Switch checked={editingProduct.featured} onCheckedChange={c => setEditingProduct(p => p ? { ...p, featured: c } : null)} />
                                          <Label>Featured</Label>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                  <DialogFooter>
                                    <Button onClick={handleUpdateProduct}>Update Product</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteProduct(product.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredProducts.length === 0 && (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-muted-foreground">
                            No products found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Collections Tab */}
          {activeTab === 'collections' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search collections..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={isAddCollectionOpen} onOpenChange={setIsAddCollectionOpen}>
                  <DialogTrigger asChild>
                    <Button variant="hero" size="sm">
                      <Plus className="h-4 w-4 mr-2" /> Add Collection
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add New Collection</DialogTitle></DialogHeader>
                    <div className="space-y-4 py-4">
                      <Input placeholder="Name" value={newCollection.name} onChange={e => setNewCollection(c => ({ ...c, name: e.target.value }))} />
                      <Textarea placeholder="Description" value={newCollection.description} onChange={e => setNewCollection(c => ({ ...c, description: e.target.value }))} />
                      <Input placeholder="Path (e.g. /collections/new)" value={newCollection.path} onChange={e => setNewCollection(c => ({ ...c, path: e.target.value }))} />
                    </div>
                    <DialogFooter>
                      <Button onClick={handleAddCollection}>Save Collection</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="bg-card border border-border rounded-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">ID</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Name</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Description</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Path</th>
                        <th className="text-right p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCollections.map(collection => (
                        <tr key={collection.id} className="border-b border-border hover:bg-secondary/30">
                          <td className="p-4 font-medium">{collection.id}</td>
                          <td className="p-4">{collection.name}</td>
                          <td className="p-4 text-muted-foreground">{collection.description}</td>
                          <td className="p-4">{collection.path}</td>
                          <td className="p-4">
                            <div className="flex items-center justify-end gap-2">
                              <Dialog open={isEditCollectionOpen} onOpenChange={(open) => { setIsEditCollectionOpen(open); if (!open) setEditingCollection(null); }}>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => openEditCollection(collection)}>
                                    <Edit2 className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader><DialogTitle>Edit Collection</DialogTitle></DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <Input value={editingCollection?.name || ''} onChange={e => setEditingCollection(c => c ? { ...c, name: e.target.value } : null)} />
                                    <Textarea value={editingCollection?.description || ''} onChange={e => setEditingCollection(c => c ? { ...c, description: e.target.value } : null)} />
                                    <Input value={editingCollection?.path || ''} onChange={e => setEditingCollection(c => c ? { ...c, path: e.target.value } : null)} />
                                  </div>
                                  <DialogFooter>
                                    <Button onClick={handleUpdateCollection}>Update</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteCollection(collection.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredCollections.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-muted-foreground">
                            No collections found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search by order ID, name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="bg-card border border-border rounded-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Order ID</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Customer</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Date</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Items</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Total</th>
                        <th className="text-left p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Status</th>
                        <th className="text-right p-4 font-body text-sm uppercase tracking-wider text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="text-center p-8 text-muted-foreground">
                            No orders found
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((order) => (
                          <tr key={order.id} className="border-b border-border hover:bg-secondary/30">
                            <td className="p-4 font-medium">#{order.id.slice(-8)}</td>
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{order.customer.name}</p>
                                <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                              </div>
                            </td>
                            <td className="p-4 text-muted-foreground">
                              {new Date(order.date).toLocaleDateString()}
                            </td>
                            <td className="p-4 text-muted-foreground">
                              {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                            </td>
                            <td className="p-4 font-medium text-primary">
                              PKR {order.total.toFixed(2)}
                            </td>
                            <td className="p-4">
                              <span className={cn(
                                "px-3 py-1 text-xs rounded-full font-medium",
                                order.status === 'Processing' && "bg-blue-500/10 text-blue-500",
                                order.status === 'Shipped' && "bg-yellow-500/10 text-yellow-500",
                                order.status === 'Delivered' && "bg-green-500/10 text-green-500"
                              )}>
                                {order.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-end gap-2">
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                                    <DialogHeader>
                                      <DialogTitle>Order Details #{order.id.slice(-8)}</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-6 py-4">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <p className="text-sm text-muted-foreground">Customer</p>
                                          <p className="font-medium">{order.customer.name}</p>
                                          <p className="text-sm">{order.customer.email}</p>
                                          <p className="text-sm">{order.customer.phone}</p>
                                        </div>
                                        <div>
                                          <p className="text-sm text-muted-foreground">Shipping Address</p>
                                          <p className="font-medium">{order.customer.address}</p>
                                        </div>
                                      </div>

                                      <div>
                                        <p className="text-sm text-muted-foreground mb-3">Ordered Items</p>
                                        <div className="space-y-4">
                                          {order.items.map((item, idx) => (
                                            <div key={idx} className="flex gap-4 py-4 border-b border-border last:border-0">
                                              <div className="w-20 h-20 bg-secondary rounded-sm overflow-hidden shrink-0">
                                                <img
                                                  src={item.product.images[0] || '/placeholder.jpg'}
                                                  alt={item.product.name}
                                                  className="w-full h-full object-cover"
                                                />
                                              </div>
                                              <div className="flex-1">
                                                <p className="font-medium">{item.product.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                  Size: {item.size} • Color: {item.color}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                  Quantity: {item.quantity}
                                                </p>
                                              </div>
                                              <div className="text-right">
                                                <p className="font-medium">
                                                  PKR {(item.product.price * item.quantity).toFixed(2)}
                                                </p>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                      <div className="grid grid-cols-3 gap-4 text-sm">
                                        <div>
                                          <p className="text-muted-foreground">Subtotal</p>
                                          <p className="font-medium">PKR {order.subtotal.toFixed(2)}</p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground">Shipping</p>
                                          <p className="font-medium">PKR {order.shipping.toFixed(2)}</p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground">Tax</p>
                                          <p className="font-medium">PKR {order.tax.toFixed(2)}</p>
                                        </div>
                                      </div>

                                      <div className="border-t border-border pt-4">
                                        <div className="flex justify-between">
                                          <p className="text-lg font-semibold">Total</p>
                                          <p className="text-lg font-semibold text-primary">
                                            PKR {order.total.toFixed(2)}
                                          </p>
                                        </div>
                                      </div>

                                      <div className="flex justify-between text-sm">
                                        <div>
                                          <p className="text-muted-foreground">Payment Method</p>
                                          <p className="font-medium capitalize">
                                            {order.paymentMethod.replace('_', ' ')}
                                          </p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground">Shipping Method</p>
                                          <p className="font-medium capitalize">
                                            {order.shippingMethod}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>

                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-destructive"
                                  onClick={() => handleDeleteOrder(order.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Placeholder for Customers & Settings */}
          {(activeTab === 'customers' || activeTab === 'settings') && (
            <div className="flex items-center justify-center h-64 bg-card border border-border rounded-sm">
              <p className="text-muted-foreground">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} section coming soon...
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;