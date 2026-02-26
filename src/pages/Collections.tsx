// Collections.tsx - Pure black theme with gold accents
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { useAllProducts, useCollections } from '@/hooks/useSupabase';

const Collections = () => {
  const { data: products, isLoading: productsLoading } = useAllProducts();
  const { data: collections, isLoading: collectionsLoading } = useCollections();

  if (productsLoading || collectionsLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-gray-400 text-lg">Loading collections...</p>
        </div>
      </Layout>
    );
  }

  const productsList = products || [];
  const collectionsList = (collections || []).map(c => ({
    id: c.id,
    name: c.name,
    description: `${c.name}'s Collection`,
    path: `/collections/${c.name.toLowerCase()}`,
  }));

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <section className="py-24 bg-zinc-950 border-b border-zinc-900">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <p className="text-sm tracking-widest text-amber-500 uppercase mb-4">
              Discover
            </p>
            <h1 className="text-5xl md:text-6xl font-light mb-6">
              Our Collections
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Explore our carefully curated collections, each piece designed with
              meticulous attention to detail and crafted from premium materials.
            </p>
          </div>
        </section>

        {/* Categories / Collections */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {collectionsList.length === 0 ? (
                <p className="col-span-full text-center text-gray-500 py-16 text-lg">
                  No collections available.
                </p>
              ) : (
                collectionsList.map((category) => (
                  <Link
                    key={category.id}
                    to={category.path}
                    className="group relative p-12 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl 
                               hover:border-amber-500 hover:bg-zinc-900/80 transition-all duration-700 
                               shadow-2xl hover:shadow-amber-500/20"
                  >
                    <div className="space-y-6">
                      <h3 className="text-4xl font-medium text-white group-hover:text-amber-400 transition-colors duration-500">
                        {category.name}
                      </h3>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        {category.description}
                      </p>
                      <div className="inline-flex items-center text-amber-500 text-sm font-semibold uppercase tracking-widest">
                        Explore Collection
                        <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-4 transition-transform duration-500" />
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Product Sliders */}
        <section className="py-20 bg-zinc-950">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              All Products
            </h2>

            {productsList.length === 0 ? (
              <p className="text-center text-gray-500 py-20 text-lg">
                No products available at the moment.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {productsList.map((product) => (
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

export default Collections;