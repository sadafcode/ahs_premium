import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-gradient-gold">
              AHS Premium Wear
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Elevating everyday elegance with premium quality clothing crafted for the distinguished individual.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/ahspremiumwear.pk?igsh=MWZmaGlhb3RzamRleg==" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://wa.me/" className="text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-medium text-foreground">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/collections/premium" className="text-muted-foreground hover:text-primary transition-colors text-sm">Premium Collection</Link></li>
              <li><Link to="/collections/men" className="text-muted-foreground hover:text-primary transition-colors text-sm">Men's Collection</Link></li>
              <li><Link to="/collections/women" className="text-muted-foreground hover:text-primary transition-colors text-sm">Women's Collection</Link></li>
              <li><Link to="/collections" className="text-muted-foreground hover:text-primary transition-colors text-sm">All Collections</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-medium text-foreground">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Press</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-medium text-foreground">Customer Care</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Shipping & Returns</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Size Guide</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">FAQs</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 AHS Premium Wear. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Crafted with excellence
          </p>
        </div>
      </div>
    </footer>
  );
};