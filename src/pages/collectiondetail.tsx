// src/pages/CollectionDetail.tsx - Pure black theme with gold accents (no blue)
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { Product as BaseProduct, products as initialProducts } from '@/data/products';

interface Collection {
  id: string;
  name: string;
  description: string;
  path: string;
}

const CollectionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [productsList, setProductsList] = useState<(BaseProduct & { collection?: string })[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      document.title = `AHs Premium Wear | ${id.charAt(0).toUpperCase() + id.slice(1).replace('-', ' ')}`;
    }

    const loadData = async () => {
      try {
        let collectionsData: Collection[] = [];

        const storedCollections = localStorage.getItem('collections');
        if (storedCollections) {
          try {
            const parsed = JSON.parse(storedCollections);
            if (Array.isArray(parsed)) {
              collectionsData = parsed;
            }
          } catch (e) {
            console.error('Failed to parse collections:', e);
          }
        }

        if (collectionsData.length === 0) {
          const defaultCollections: Collection[] = [
            { id: 'premium', name: 'Premium Collection', description: 'Our most exclusive pieces crafted from the finest materials', path: '/collections/premium' },
            { id: 'men', name: "Men's Collection", description: 'Sophisticated essentials for the modern gentleman', path: '/collections/men' },
            { id: 'women', name: "Women's Collection", description: 'Elegant designs for the contemporary woman', path: '/collections/women' },
          ];
          collectionsData = defaultCollections;
          localStorage.setItem('collections', JSON.stringify(defaultCollections));
        }

        const found = collectionsData.find((c: Collection) => c.id === id);
        setCollection(found || null);

        const storedProducts = localStorage.getItem('products');
        let productsToUse: any[] = [];

        if (storedProducts) {
          try {
            const parsed = JSON.parse(storedProducts);
            if (Array.isArray(parsed)) {
              // Ensure all products have the collection property
              productsToUse = parsed.map((p: any) => ({
                ...p,
                collection: p.collection || (p.category === 'men'
                  ? 'men'
                  : p.category === 'women'
                    ? 'women'
                    : 'premium')
              }));
            }
          } catch (e) {
            console.error('Failed to parse products:', e);
          }
        }

        if (productsToUse.length === 0) {
          productsToUse = initialProducts.map((p: any) => ({
            ...p,
            collection:
              p.category === 'men'
                ? 'men'
                : p.category === 'women'
                ? 'women'
                : 'premium',
          }));
          localStorage.setItem('products', JSON.stringify(productsToUse));
        }

        setProductsList(productsToUse);
      } catch (error) {
        console.error('Error loading data:', error);
        setCollection(null);
        const fallbackProducts = initialProducts.map((p: any) => ({
          ...p,
          collection:
            p.category === 'men'
              ? 'men'
              : p.category === 'women'
              ? 'women'
              : 'premium',
        }));
        setProductsList(fallbackProducts);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [id]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-gray-400 text-lg">Loading collection...</p>
        </div>
      </Layout>
    );
  }

  if (!collection) {
    return (
      <Layout>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-gray-400 text-lg">Collection not found</p>
        </div>
      </Layout>
    );
  }

  const filteredProducts = productsList.filter((p) => p.collection === id);

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <section className="py-24 bg-zinc-950 border-b border-zinc-900">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <p className="text-sm tracking-widest text-amber-500 uppercase mb-4">
              {collection.name}
            </p>
            <h1 className="text-5xl md:text-6xl font-light mb-6">
              {collection.name}
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {collection.description}
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 bg-zinc-950">
          <div className="container mx-auto px-4 lg:px-8">
            {filteredProducts.length === 0 ? (
              <p className="text-center text-gray-500 py-20 text-lg">
                No products available in this collection.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};
export default CollectionDetail;