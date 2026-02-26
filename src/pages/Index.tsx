import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { useAllProducts } from '@/hooks/useSupabase';
import { getFeaturedProducts } from '@/data/products';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Placeholder image URLs - Replace these with your actual local images
// Make sure you have slider1.JPG, slider2.JPG, slider3.JPG, slider4.JPG in your assets folder
const sliderImages = {
  slider1: '/slider1.JPG', // WINTER NEW ARRIVALS
  slider2: '/slider2.JPG', // 30% OFF Winter Collection
  slider3: '/slider3.JPG', // Winter Sweat Shirts
  slider4: '/slider4.JPG', // Opening Sale - 30% OFF
};

const Index = () => {
  const { data: supabaseProducts, isLoading } = useAllProducts();
  
  // Use Supabase products (first 8 as featured), fallback to local data
  const featuredProducts = supabaseProducts && supabaseProducts.length > 0
    ? supabaseProducts.slice(0, 8)
    : getFeaturedProducts();

  // Updated with 4 advertisements matching your image content
  const advertisements = [
    {
      title: 'Winter New Arrivals',
      subtitle: 'Fresh Styles for the Season',
      desc: 'Discover our latest winter collection with premium quality and modern designs.',
      buttonText: 'Shop Now',
      path: '/collections/new-arrivals',
      image: sliderImages.slider1
    },
    {
      title: '30% OFF',
      subtitle: 'Winter Collection Limited Time Offer',
      desc: 'Don\'t miss our exclusive winter sale with massive discounts on selected items.',
      buttonText: 'Get Discount',
      path: '/sales/winter-sale',
      image: sliderImages.slider2
    },
    {
      title: 'Winter Sweat Shirts',
      subtitle: 'Stay Warm in Style',
      desc: 'Premium comfort meets fashion with our exclusive winter sweat shirts collection.',
      buttonText: 'Browse Collection',
      path: '/collections/sweat-shirts',
      image: sliderImages.slider3
    },
    {
      title: 'Opening Sale',
      subtitle: '30% OFF Entire Store',
      desc: 'Celebrate our grand opening with special discounts on all premium collections.',
      buttonText: 'Start Shopping',
      path: '/collections/all',
      image: sliderImages.slider4
    },
  ];

  // Category images (separate from slider images)
  // SEPARATE IMAGES FOR CATEGORY CARDS
  const categoryImages = {
    premium: '/premiumsection.jpg',
    men: '/menappearl.jpg',
    women: 'womenapperal.jpg',
  };

  const categories = [
    { 
      name: 'Premium', 
      path: '/collections/premium', 
      desc: 'Exclusive luxury pieces',
      image: categoryImages.premium
    },
    { 
      name: "Men's", 
      path: '/collections/men', 
      desc: 'Sophisticated menswear',
      image: categoryImages.men
    },
    { 
      name: "Women's", 
      path: '/collections/women', 
      desc: 'Elegant womenswear',
      image: categoryImages.women
    },
  ];

  return (
    <Layout>
      {/* Our Collections Section - START OF PAGE */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
              Shop by Category
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light">
              Our Collections
            </h2>
          </div>

          {/* Grid layout for desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={category.path}
                to={category.path}
                className="group relative h-[500px] overflow-hidden rounded-sm border border-border hover:border-primary transition-all duration-500 block animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-background/20 transition-opacity duration-500 group-hover:opacity-70" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center transform transition-all duration-500 group-hover:translate-y-[-20px]">
                  <h3 className="font-display text-3xl font-medium mb-2 text-white group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-6">{category.desc}</p>
                  <span className="font-body text-xs tracking-widest uppercase text-primary opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    View Collection <ArrowRight className="inline h-4 w-4 ml-1" />
                  </span>
                </div>
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-500 rounded-sm" />
              </Link>
            ))}
          </div>

          {/* Slider for mobile/tablet */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                centeredSlides: true,
              },
            }}
            className="md:hidden categories-swiper-mobile"
          >
            {categories.map((category, index) => (
              <SwiperSlide key={category.path}>
                <Link
                  to={category.path}
                  className="group relative h-[500px] overflow-hidden rounded-sm border border-border hover:border-primary transition-all duration-500 block"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-background/20 transition-opacity duration-500 group-hover:opacity-70" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center transform transition-all duration-500 group-hover:translate-y-[-20px]">
                    <h3 className="font-display text-3xl font-medium mb-2 text-white group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-300 text-sm mb-6">{category.desc}</p>
                    <span className="font-body text-xs tracking-widest uppercase text-primary opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      View Collection <ArrowRight className="inline h-4 w-4 ml-1" />
                    </span>
                  </div>
                  <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-500 rounded-sm" />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Main Promotional Slider Section - Now with 4 slides */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
              Winter Specials
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light">
              Exclusive Winter Collection
            </h2>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            spaceBetween={0}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            effect="fade"
            speed={800}
            loop={true}
            className="main-promotional-swiper rounded-lg overflow-hidden shadow-2xl"
          >
            {advertisements.map((ad, index) => (
              <SwiperSlide key={ad.title}>
                <div className="relative h-[450px] md:h-[550px] lg:h-[600px] flex items-center justify-center text-center">
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${ad.image})` }}
                  />
                  {/* Dark Overlay for better text readability - REMOVED GRADIENT */}
                  <div className="absolute inset-0 bg-black/60" />
                  
                  {/* Content - Positioned to match your image text */}
                  <div className="relative z-10 space-y-4 md:space-y-6 px-4 md:px-8 max-w-4xl mx-auto">
                    <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold animate-slide-down text-white drop-shadow-lg">
                      {ad.title}
                    </h3>
                    <h4 className="font-display text-xl md:text-3xl lg:text-4xl font-medium animate-slide-up text-white drop-shadow-lg" style={{ animationDelay: '200ms' }}>
                      {ad.subtitle}
                    </h4>
                    <p className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto animate-fade-in text-gray-100 drop-shadow-lg" style={{ animationDelay: '400ms' }}>
                      {ad.desc}
                    </p>
                    <div className="pt-4">
                      <Link to={ad.path}>
                        <Button variant="hero" size="lg" className="animate-bounce-in text-lg px-8 py-6" style={{ animationDelay: '600ms' }}>
                          {ad.buttonText} <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  {/* Decorative Border */}
                  <div className="absolute inset-0 border-4 border-white/20 animate-pulse-slow" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
                Curated Selection
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light">
                Featured Pieces
              </h2>
            </div>
            <Link to="/collections">
              <Button variant="minimal">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              <>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[3/4] bg-card rounded-sm mb-4" />
                    <div className="h-4 bg-card rounded-sm mb-2" />
                    <div className="h-4 bg-card rounded-sm w-2/3" />
                  </div>
                ))}
              </>
            ) : (
              featuredProducts.map((product, index) => (
                <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Testimonial/CTA Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="font-display text-2xl md:text-3xl font-light italic text-foreground leading-relaxed">
              "AHS Premium Wear has completely transformed my wardrobe. The quality and attention 
              to detail in every piece is simply unmatched. True luxury at its finest."
            </blockquote>
            <div>
              <p className="font-body font-medium text-foreground">Alexandra Chen</p>
              <p className="font-body text-sm text-muted-foreground">Fashion Editor, Vogue</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="font-display text-3xl md:text-4xl font-light">
              Join the <span className="text-gradient-gold">Elite Circle</span>
            </h2>
            <p className="text-muted-foreground">
              Subscribe for exclusive access to new collections, private sales, and style insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-secondary border border-border rounded-sm px-4 py-3 font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <Button variant="hero">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;