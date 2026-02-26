import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

// ============================================
// INTERFACES
// ============================================

export interface Collection {
  id: string;
  name: string;
  created_at?: string;
}

export interface SupabaseProduct {
  id: string;
  collection_id: string;
  product_name: string;
  product_detail: string | null;
  color: string;
  size: string;
  price: number;
  image_url: string | null;
  stock: number;
  created_at?: string;
}

export interface Order {
  id: string;
  user_name: string;
  user_email: string;
  address: string;
  city: string;
  country: string;
  total_price: number;
  status: string;
  created_at?: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name?: string;
  quantity: number;
}

// ============================================
// COLLECTIONS
// ============================================

export const useCollections = () => {
  return useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .order('name');

      if (error) throw error;
      return data as Collection[];
    },
  });
};

export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (collectionData: { name: string }) => {
      const { data, error } = await supabase
        .from('collections')
        .insert(collectionData)
        .select()
        .single();
      
      if (error) throw error;
      return data as Collection;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('collections')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

// ============================================
// PRODUCTS
// ============================================

// Color name to hex code mapping
const colorHexMap: Record<string, string> = {
  'black': '#000000',
  'charcoal': '#36454F',
  'navy': '#000080',
  'blue': '#0000FF',
  'red': '#FF0000',
  'burgundy': '#800020',
  'green': '#008000',
  'forest': '#228B22',
  'emerald': '#50C878',
  'olive': '#808000',
  'brown': '#A52A2A',
  'camel': '#C19A6B',
  'khaki': '#C3B091',
  'beige': '#F5F5DC',
  'sand': '#C2B280',
  'cream': '#FFFDD0',
  'ivory': '#FFFFF0',
  'champagne': '#F7E7CE',
  'gray': '#808080',
  'grey': '#808080',
  'white': '#FFFFFF',
  'purple': '#800080',
  'orange': '#FFA500',
  'yellow': '#FFFF00',
  'gold': '#FFD700',
  'pink': '#FFC0CB',
  'blush': '#DE5D83',
};

const getColorHex = (colorName: string): string => {
  const lowerName = colorName.toLowerCase().trim();
  return colorHexMap[lowerName] || '#000000';
};

// Helper to get collection name from ID
const getCollectionName = (collectionId: string, collections: Collection[]): string => {
  const collection = collections.find(c => c.id === collectionId);
  return collection?.name || 'Premium';
};

// Helper to map Supabase product to app product
const mapToProduct = (product: SupabaseProduct, collections: Collection[] = []) => {
  const collectionName = getCollectionName(product.collection_id, collections);
  
  const categoryMap: Record<string, 'premium' | 'men' | 'women'> = {
    'Premium': 'premium',
    'Men': 'men',
    'Women': 'women',
  };

  return {
    id: product.id,
    name: product.product_name,
    description: product.product_detail || '',
    price: product.price,
    category: categoryMap[collectionName] || 'premium' as 'premium' | 'men' | 'women',
    season: 'all' as 'winter' | 'summer' | 'all',
    images: product.image_url ? [product.image_url] : ['/placeholder.svg'],
    sizes: product.size ? [product.size] : ['S', 'M', 'L', 'XL'],
    colors: product.color ? [{ name: product.color, hex: getColorHex(product.color) }] : [],
    inStock: product.stock > 0,
    featured: false,
    originalPrice: undefined,
    details: product.product_detail ? [product.product_detail] : [],
    collection: collectionName.toLowerCase() as 'premium' | 'men' | 'women',
  };
};

// Fetch all products
export const useAllProducts = () => {
  return useQuery({
    queryKey: ['allProducts'],
    queryFn: async () => {
      const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const { data: collections } = await supabase.from('collections').select('id, name');
      
      return (products as SupabaseProduct[]).map(p => 
        mapToProduct(p, collections || [])
      );
    },
  });
};

// Fetch products by collection/category
export const useProducts = (category?: string) => {
  return useQuery({
    queryKey: ['products', category],
    queryFn: async () => {
      // First get collections
      const { data: collections, error: collectionsError } = await supabase
        .from('collections')
        .select('id, name');

      if (collectionsError) throw collectionsError;

      // If category is specified, filter by collection_id
      let query = supabase.from('products').select('*');

      if (category) {
        const collectionNameMap: Record<string, string> = {
          'premium': 'Premium',
          'men': 'Men',
          'women': 'Women',
        };
        const collectionName = collectionNameMap[category.toLowerCase()] || category;
        const collection = collections?.find(c => c.name === collectionName);

        if (collection) {
          query = query.eq('collection_id', collection.id);
        } else {
          // If collection not found, return empty array
          return [];
        }
      }

      const { data, error } = await query;

      if (error) throw error;

      return (data as SupabaseProduct[]).map(p => mapToProduct(p, collections || []));
    },
  });
};

// Fetch single product by ID
export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data: product, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      const { data: collections } = await supabase.from('collections').select('id, name');
      
      return mapToProduct(product as SupabaseProduct, collections || []);
    },
    enabled: !!id,
  });
};

// Create product
export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productData: Omit<SupabaseProduct, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('products')
        .insert(productData)
        .select()
        .single();
      
      if (error) throw error;
      return data as SupabaseProduct;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['allProducts'] });
    },
  });
};

// Update product
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...productData }: { id: string } & Partial<SupabaseProduct>) => {
      const { data, error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data as SupabaseProduct;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['allProducts'] });
    },
  });
};

// Delete product
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['allProducts'] });
    },
  });
};

// ============================================
// ORDERS
// ============================================

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (orderData: {
      user_name: string;
      user_email: string;
      address: string;
      city: string;
      country: string;
      total_price: number;
      items: Array<{ 
        product_id: string; 
        product_name?: string;
        quantity: number;
      }>;
    }) => {
      // Insert order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_name: orderData.user_name,
          user_email: orderData.user_email,
          address: orderData.address,
          city: orderData.city,
          country: orderData.country,
          total_price: orderData.total_price,
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Insert order items with product name
      if (orderData.items.length > 0) {
        const orderItems = orderData.items.map(item => ({
          order_id: order.id,
          product_id: item.product_id,
          product_name: item.product_name,
          quantity: item.quantity,
        }));

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems);

        if (itemsError) throw itemsError;
      }

      return order;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

// Fetch all orders (admin)
export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            id,
            product_id,
            quantity
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as (Order & { order_items: OrderItem[] })[];
    },
  });
};

// Update order status
export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data as Order;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};
