export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  category: 'premium' | 'men' | 'women';
  season: 'winter' | 'summer' | 'all';
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  featured: boolean;
  collection?: 'premium' | 'men' | 'women';
}

export const products: Product[] = [
  // Premium Collection
  {
    id: 'p1',
    name: 'Royal Cashmere Overcoat',
    price: 1299,
    originalPrice: 1599,
    description: 'Luxurious cashmere overcoat crafted from the finest Mongolian cashmere. A timeless piece for the distinguished gentleman.',
    details: ['100% Pure Mongolian Cashmere', 'Hand-stitched details', 'Silk lining', 'Made in Italy', 'Dry clean only'],
    category: 'premium',
    season: 'winter',
    images: ['/img1.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Charcoal', hex: '#36454F' }, { name: 'Camel', hex: '#C19A6B' }, { name: 'Navy', hex: '#000080' }],
    inStock: true,
    featured: true,
  },
  {
    id: 'p2',
    name: 'Silk Evening Gown',
    price: 2499,
    description: 'Exquisite silk evening gown with hand-embroidered details. Perfect for galas and exclusive events.',
    details: ['100% Mulberry Silk', 'Hand embroidery', 'Custom fitting available', 'Made in France'],
    category: 'premium',
    season: 'all',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Champagne', hex: '#F7E7CE' }, { name: 'Midnight', hex: '#191970' }, { name: 'Bordeaux', hex: '#800020' }],
    inStock: true,
    featured: true,
  },
  {
    id: 'p3',
    name: 'Diamond-Cut Blazer',
    price: 899,
    description: 'Precision-tailored blazer with diamond-cut lapels and gold-plated buttons.',
    details: ['Italian wool blend', 'Gold-plated buttons', 'Peak lapels', 'Fully canvassed construction'],
    category: 'premium',
    season: 'all',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Ivory', hex: '#FFFFF0' }],
    inStock: true,
    featured: true,
  },
  // Men's Winter
  {
    id: 'm1',
    name: 'Heritage Wool Peacoat',
    price: 549,
    originalPrice: 699,
    description: 'Classic double-breasted peacoat in premium wool. Timeless style meets modern comfort.',
    details: ['80% Wool, 20% Cashmere', 'Double-breasted closure', 'Quilted lining', 'Water-resistant'],
    category: 'men',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Navy', hex: '#000080' }, { name: 'Grey', hex: '#808080' }, { name: 'Black', hex: '#000000' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'm2',
    name: 'Merino Cable Knit Sweater',
    price: 289,
    description: 'Luxurious merino wool sweater with classic cable knit pattern.',
    details: ['100% Extra-fine Merino', 'Cable knit pattern', 'Ribbed cuffs and hem', 'Machine washable'],
    category: 'men',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'Cream', hex: '#FFFDD0' }, { name: 'Forest', hex: '#228B22' }, { name: 'Burgundy', hex: '#800020' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'm3',
    name: 'Alpine Down Jacket',
    price: 699,
    description: 'Premium down jacket with water-resistant shell. Engineered for extreme warmth.',
    details: ['800-fill goose down', 'Water-resistant outer', 'YKK zippers', 'Packable design'],
    category: 'men',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Black', hex: '#000000' }, { name: 'Olive', hex: '#808000' }],
    inStock: true,
    featured: true,
  },
  // Men's Summer
  {
    id: 'm4',
    name: 'Linen Resort Shirt',
    price: 189,
    description: 'Breathable pure linen shirt perfect for warm summer days.',
    details: ['100% European Linen', 'Mother of pearl buttons', 'Relaxed fit', 'Easy care'],
    category: 'men',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Sky', hex: '#87CEEB' }, { name: 'Sand', hex: '#C2B280' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'm5',
    name: 'Premium Cotton Polo',
    price: 149,
    description: 'Egyptian cotton polo with refined details and superior comfort.',
    details: ['100% Egyptian Cotton', 'Pique weave', 'Embroidered logo', 'Athletic fit'],
    category: 'men',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Navy', hex: '#000080' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#000000' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'm6',
    name: 'Tailored Chino Shorts',
    price: 129,
    description: 'Perfectly tailored chino shorts in premium stretch cotton.',
    details: ['98% Cotton, 2% Elastane', 'Tailored fit', '9" inseam', 'Side pockets'],
    category: 'men',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: [{ name: 'Khaki', hex: '#C3B091' }, { name: 'Navy', hex: '#000080' }, { name: 'Stone', hex: '#928E85' }],
    inStock: true,
    featured: false,
  },
  // Women's Winter
  {
    id: 'w1',
    name: 'Cashmere Wrap Coat',
    price: 899,
    originalPrice: 1099,
    description: 'Elegant wrap coat in pure cashmere with a flattering silhouette.',
    details: ['100% Cashmere', 'Wrap style with belt', 'Shawl collar', 'Fully lined'],
    category: 'women',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'Camel', hex: '#C19A6B' }, { name: 'Black', hex: '#000000' }, { name: 'Blush', hex: '#DE5D83' }],
    inStock: true,
    featured: true,
  },
  {
    id: 'w2',
    name: 'Wool Turtleneck Dress',
    price: 449,
    description: 'Sophisticated turtleneck dress in soft wool blend. Perfect for office to evening.',
    details: ['70% Wool, 30% Cashmere', 'Midi length', 'Ribbed texture', 'Fitted silhouette'],
    category: 'women',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Charcoal', hex: '#36454F' }, { name: 'Burgundy', hex: '#800020' }, { name: 'Forest', hex: '#228B22' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'w3',
    name: 'Velvet Evening Blazer',
    price: 599,
    description: 'Luxurious velvet blazer with satin lapels. Statement piece for special occasions.',
    details: ['Silk velvet', 'Satin lapels', 'Single button closure', 'Silk lining'],
    category: 'women',
    season: 'winter',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Emerald', hex: '#50C878' }, { name: 'Ruby', hex: '#E0115F' }, { name: 'Midnight', hex: '#191970' }],
    inStock: true,
    featured: false,
  },
  // Women's Summer
  {
    id: 'w4',
    name: 'Silk Maxi Dress',
    price: 699,
    description: 'Flowing silk maxi dress with delicate floral print. Effortlessly elegant.',
    details: ['100% Silk', 'V-neckline', 'Side slit', 'Adjustable straps'],
    category: 'women',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Ivory Floral', hex: '#FFFFF0' }, { name: 'Blush', hex: '#FFB6C1' }],
    inStock: true,
    featured: true,
  },
  {
    id: 'w5',
    name: 'Linen Palazzo Pants',
    price: 249,
    description: 'Wide-leg linen pants with a high waist. Ultimate summer sophistication.',
    details: ['100% Linen', 'High waist', 'Wide leg', 'Side pockets'],
    category: 'women',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Sand', hex: '#C2B280' }, { name: 'Black', hex: '#000000' }],
    inStock: true,
    featured: false,
  },
  {
    id: 'w6',
    name: 'Cotton Broderie Blouse',
    price: 189,
    description: 'Romantic broderie anglaise blouse in premium cotton.',
    details: ['100% Cotton', 'Broderie anglaise embroidery', 'Puff sleeves', 'Button front'],
    category: 'women',
    season: 'summer',
    images: ['/placeholder.svg'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Cream', hex: '#FFFDD0' }],
    inStock: true,
    featured: false,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string, season?: string): Product[] => {
  return products.filter(p => {
    const categoryMatch = p.category === category;
    const seasonMatch = !season || p.season === season || p.season === 'all';
    return categoryMatch && seasonMatch;
  });
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};
