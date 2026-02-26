import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useProducts } from '@/hooks/useSupabase';

const categoryInfo: Record<string, { title: string; description: string }> = {
  premium: {
    title: 'Premium Collection',
    description: 'Our most exclusive pieces, crafted from the world\'s finest materials with unparalleled attention to detail.',
  },
  men: {
    title: "Men's Collection",
    description: 'Sophisticated essentials for the modern gentleman. Timeless style meets contemporary comfort.',
  },
  women: {
    title: "Women's Collection",
    description: 'Elegant designs for the contemporary woman. Feminine grace with modern sensibility.',
  },
};

const CollectionCategory = () => {
  const { category } = useParams<{ category: string }>();
  const [selectedSeason, setSelectedSeason] = useState<string | null>(null);
  
  const { data: products, isLoading } = useProducts(category);

  const info = categoryInfo[category || ''] || { title: 'Collection', description: '' };
  const showSeasonFilter = category === 'men' || category === 'women';

  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <nav className="mb-8">
            <ol className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link to="/collections" className="hover:text-primary transition-colors">Collections</Link></li>
              <li>/</li>
              <li className="text-foreground capitalize">{category}</li>
            </ol>
          </nav>
          <h1 className="font-display text-5xl md:text-6xl font-light mb-6">
            {info.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {info.description}
          </p>
        </div>
      </section>

      {/* Season Filter */}
      {showSeasonFilter && (
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant={selectedSeason === null ? 'default' : 'outline'}
                onClick={() => setSelectedSeason(null)}
              >
                All Seasons
              </Button>
              <Button
                variant={selectedSeason === 'winter' ? 'default' : 'outline'}
                onClick={() => setSelectedSeason('winter')}
              >
                Winter Collection
              </Button>
              <Button
                variant={selectedSeason === 'summer' ? 'default' : 'outline'}
                onClick={() => setSelectedSeason('summer')}
              >
                Summer Collection
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Products */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          {isLoading ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">Loading products...</p>
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products
                .filter(p => {
                  const seasonMatch = !selectedSeason || p.season === selectedSeason || p.season === 'all';
                  return seasonMatch;
                })
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found in this collection.</p>
              <Link to="/collections" className="mt-4 inline-block">
                <Button variant="outline">Browse Other Collections</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CollectionCategory;
