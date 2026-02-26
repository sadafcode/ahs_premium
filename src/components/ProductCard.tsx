import { Link } from 'react-router-dom';
import { Product as LocalProduct } from '@/data/products';
import { cn } from '@/lib/utils';

// Supabase product type
export interface SupabaseProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  season: string;
  colors: { name: string; hex: string }[];
  originalPrice?: number;
}

type ProductType = LocalProduct | SupabaseProduct;

interface ProductCardProps {
  product: ProductType;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className={cn(
        "group block bg-gradient-card rounded-sm overflow-hidden border border-border hover:border-primary/50 transition-all duration-500",
        className
      )}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
        <img
          src={product.images?.[0] || '/placeholder.svg'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.originalPrice && (
          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs px-3 py-1 font-body tracking-wider uppercase">
            Sale
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="p-6 space-y-2">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-body">
          {product.category} · {product.season}
        </p>
        <h3 className="font-display text-lg font-medium text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="font-body font-semibold text-primary">
            ₨{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm text-muted-foreground line-through">
              ₨{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <div className="flex gap-2 pt-2">
          {product.colors?.slice(0, 4).map((color) => (
            <span
              key={color.name}
              className="w-4 h-4 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </Link>
  );
};