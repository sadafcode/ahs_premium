import { Layout } from '@/components/Layout';
import { Award, Globe, Heart, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
            AHS
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-light mb-6">
            About AHS Premium Wear
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Where timeless elegance meets contemporary sophistication.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
              <div className="aspect-[4/5] bg-gradient-card border border-border rounded-sm" />
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-light">Our Heritage</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Founded with a vision to redefine premium fashion, AHS Premium Wear 
                  has grown from a small atelier into a globally recognized symbol of 
                  excellence in clothing design and craftsmanship.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every piece in our collection tells a story of dedication, precision, 
                  and an unwavering commitment to quality that transcends seasons and trends.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
              <div className="space-y-6 md:order-2">
                <h2 className="font-display text-3xl font-light">Our Philosophy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that true luxury lies in the details—the weight of a fabric, 
                  the precision of a stitch, the perfect drape of a garment. Our designs 
                  are created for those who appreciate the finer things in life.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Sustainability and ethical practices are at the core of everything we do. 
                  We partner with artisans who share our values, ensuring that every piece 
                  is crafted with respect for both people and planet.
                </p>
              </div>
              <div className="aspect-[4/5] bg-gradient-card border border-border rounded-sm md:order-1" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
              What We Stand For
            </p>
            <h2 className="font-display text-4xl font-light">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Excellence',
                description: 'Uncompromising quality in every stitch and seam.',
              },
              {
                icon: Sparkles,
                title: 'Innovation',
                description: 'Blending traditional craftsmanship with modern design.',
              },
              {
                icon: Heart,
                title: 'Sustainability',
                description: 'Responsible fashion that respects our planet.',
              },
              {
                icon: Globe,
                title: 'Global Vision',
                description: 'Designs that transcend borders and cultures.',
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-8 bg-gradient-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500"
              >
                <value.icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h3 className="font-display text-xl mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Years of Excellence' },
              { number: '50K+', label: 'Happy Customers' },
              { number: '200+', label: 'Exclusive Designs' },
              { number: '30+', label: 'Countries Served' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <span className="font-display text-4xl md:text-5xl text-gradient-gold">
                  {stat.number}
                </span>
                <p className="text-muted-foreground mt-2 text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;