import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, MessageSquare, Clock } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Send email using a serverless function or API endpoint
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to: 'ahspremiumwear@gmail.com', // Your email address
          from: formData.email, // Customer's email
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send email');
      }

      toast({
        title: "Message Sent Successfully",
        description: "Thank you for contacting us. We'll respond within 24 hours.",
      });
      
      // Reset form
      setFormData({ 
        name: '', 
        email: '', 
        subject: '', 
        message: '' 
      });
      setErrors({});
      
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Message Failed",
        description: "We couldn't send your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="font-body text-sm tracking-[0.3em] text-primary uppercase mb-4">
            Get In Touch
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-light mb-6">
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about our collections, 
            sizing, or anything else, our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="font-display text-3xl font-light mb-8">
                  Let's Start a Conversation
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Have a question or need styling advice? Our dedicated customer care team 
                  is here to provide personalized assistance for all your needs.
                </p>
              </div>

              <div className="space-y-6">
                {/* Email */}
                <a
                  href="mailto:ahspremiumwear@gmail.com"
                  className="flex items-start gap-4 p-6 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500 group"
                >
                  <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg mb-1 group-hover:text-primary transition-colors">
                      Email Us
                    </h3>
                    <p className="text-muted-foreground text-sm">ahspremiumwear@gmail.com</p>
                    <p className="text-muted-foreground text-xs mt-1">We'll respond within 24 hours</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+923393741334"
                  className="flex items-start gap-4 p-6 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500 group"
                >
                  <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg mb-1 group-hover:text-primary transition-colors">
                      Call Us
                    </h3>
                    <p className="text-muted-foreground text-sm">0339 374 1334</p>
                    <p className="text-muted-foreground text-xs mt-1">Monday-Friday, 9AM-8PM</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/923393741334"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-6 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500 group"
                >
                  <MessageSquare className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg mb-1 group-hover:text-primary transition-colors">
                      WhatsApp
                    </h3>
                    <p className="text-muted-foreground text-sm">0339 374 1334</p>
                    <p className="text-muted-foreground text-xs mt-1">Quick responses, anytime</p>
                  </div>
                </a>

                {/* Address */}
                <a
                  href="https://maps.google.com/?q=LuckOne+Mall+First+Floor+Shop+No.+F24"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-6 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500 group"
                >
                  <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg mb-1 group-hover:text-primary transition-colors">
                      Visit Us
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      LuckOne Mall<br />
                      First Floor Shop No. F24
                    </p>
                    <p className="text-muted-foreground text-xs mt-1">Click for directions</p>
                  </div>
                </a>
              </div>

              {/* Business Hours */}
              <div className="bg-card border border-border rounded-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-5 w-5 text-primary" />
                  <h3 className="font-display text-lg">Business Hours</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-muted-foreground">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border border-border rounded-sm p-8 lg:p-12">
              <h2 className="font-display text-2xl mb-8">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body text-sm uppercase tracking-wider mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${
                        errors.name ? 'border-red-500' : ''
                      }`}
                      placeholder="Your name"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-body text-sm uppercase tracking-wider mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${
                        errors.email ? 'border-red-500' : ''
                      }`}
                      placeholder="your@email.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-body text-sm uppercase tracking-wider mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={`w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors ${
                      errors.subject ? 'border-red-500' : ''
                    }`}
                    placeholder="How can we help?"
                    disabled={isSubmitting}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-500">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="block font-body text-sm uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    rows={5}
                    className={`w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none ${
                      errors.message ? 'border-red-500' : ''
                    }`}
                    placeholder="Tell us more..."
                    disabled={isSubmitting}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                <Button 
                  variant="hero" 
                  size="lg" 
                  type="submit" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="p-8 border-b border-border">
              <h2 className="font-display text-2xl mb-2">Find Our Store</h2>
              <p className="text-muted-foreground">Visit us at our physical location</p>
            </div>
            <div className="aspect-video bg-muted relative">
              {/* Map Placeholder - You can embed Google Maps here */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground font-body">
                    LuckOne Mall, First Floor Shop No. F24
                  </p>
                  <a
                    href="https://maps.google.com/?q=LuckOne+Mall+First+Floor+Shop+No.+F24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-primary hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;