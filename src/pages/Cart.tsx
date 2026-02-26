import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCreateOrder } from '@/hooks/useSupabase';
import { useToast } from '@/hooks/use-toast';

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const createOrder = useCreateOrder();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Pakistan'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast({
        title: "Cart Empty",
        description: "Please add items to your cart first.",
        variant: "destructive",
      });
      return;
    }

    // Validate that all products have valid UUIDs
    const invalidProducts = items.filter(item => {
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      return !uuidRegex.test(item.product.id);
    });

    if (invalidProducts.length > 0) {
      toast({
        title: "Invalid Cart Items",
        description: "Some items in your cart are invalid. Please clear cart and add products again.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createOrder.mutateAsync({
        user_name: `${formData.firstName} ${formData.lastName}`,
        user_email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}`,
        city: formData.city,
        country: formData.country,
        total_price: totalPrice,
        items: items.map(item => ({
          product_id: item.product.id,
          product_name: item.product.name,
          quantity: item.quantity,
        })),
      });

      items.forEach(item => {
        removeFromCart(item.product.id, item.size, item.color);
      });

      toast({
        title: "Order Placed!",
        description: "Your order has been submitted successfully. We will contact you soon.",
      });

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Pakistan'
      });
      setShowCheckoutForm(false);
      navigate('/');
    } catch (error: any) {
      console.error('Error placing order:', error);
      const errorMsg = error?.message || 'There was an error placing your order.';
      
      // Check if it's a foreign key error
      if (errorMsg.includes('foreign key')) {
        toast({
          title: "Order Failed",
          description: "Invalid products in cart. Please clear cart and add products again from the website.",
          variant: "destructive",
        });
        // Clear invalid cart
        clearCart();
      } else {
        toast({
          title: "Order Failed",
          description: errorMsg,
          variant: "destructive",
        });
      }
    }
  };

  // PKR Formatter
  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <ShoppingBag className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
            <h1 className="font-display text-4xl font-light mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Discover our premium collections and add items to your cart.
            </p>
            <Link to="/collections">
              <Button variant="hero" size="lg">
                Explore Collections
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-light mb-12 text-center">
            {showCheckoutForm ? 'Checkout' : 'Shopping Cart'}
          </h1>

          {showCheckoutForm ? (
            <div className="max-w-4xl mx-auto">
              <Button
                variant="ghost"
                onClick={() => setShowCheckoutForm(false)}
                className="mb-6"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Cart
              </Button>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Shipping & Payment */}
                <div className="space-y-8">
                  {/* Contact Information */}
                  <div className="bg-card border border-border rounded-sm p-6">
                    <h2 className="font-display text-xl mb-4">Contact Information</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2 mt-4">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="bg-card border border-border rounded-sm p-6">
                    <h2 className="font-display text-xl mb-4">Shipping Address</h2>
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code *</Label>
                        <Input
                          id="zipCode"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Input
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method - Only Cash on Delivery */}
                  <div className="bg-card border border-border rounded-sm p-6">
                    <h2 className="font-display text-xl mb-4">Payment Method</h2>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 border rounded-sm bg-secondary/50">
                        <div className="flex items-center gap-3">
                          <ShoppingBag className="h-5 w-5 text-primary" />
                          <div>
                            <span className="font-medium">Cash on Delivery</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Pay with cash when your order is delivered
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-sm">
                        <p className="text-sm text-primary font-medium">
                          Please have exact cash ready for the delivery person.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                  >
                    Place Order (Cash on Delivery)
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Your personal data will be used to process your order, support your experience
                    throughout this website, and for other purposes described in our privacy policy.
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex gap-6 p-6 bg-card border border-border rounded-sm"
                  >
                    <Link to={`/product/${item.product.id}`} className="shrink-0">
                      <div className="w-24 h-32 bg-charcoal rounded-sm overflow-hidden">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <Link to={`/product/${item.product.id}`}>
                            <h3 className="font-display text-lg hover:text-primary transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.color} · Size {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                            className="p-2 hover:bg-secondary transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-12 text-center font-body text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                            className="p-2 hover:bg-secondary transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="font-display text-lg text-primary">
                          {formatPKR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-sm p-8 sticky top-24">
                  <h2 className="font-display text-2xl mb-6">Order Summary</h2>

                  <div className="space-y-4 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                      <span>{formatPKR(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-primary">Free</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span>Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="flex justify-between py-6 border-b border-border">
                    <span className="font-display text-xl">Total</span>
                    <span className="font-display text-xl text-primary">
                      {formatPKR(totalPrice)}
                    </span>
                  </div>

                  <div className="pt-6 space-y-4">
                    <Button 
                      variant="hero" 
                      size="lg" 
                      className="w-full"
                      onClick={() => setShowCheckoutForm(true)}
                    >
                      Proceed to Checkout
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Link to="/collections" className="block">
                      <Button variant="outline" size="lg" className="w-full">
                        Continue Shopping
                      </Button>
                    </Link>
                  </div>

                  <p className="text-xs text-muted-foreground text-center mt-6">
                    We only accept Cash on Delivery payments
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Cart;