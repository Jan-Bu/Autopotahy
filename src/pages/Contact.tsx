import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, Clock, MapPin, Send, MessageCircle } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: t.contact.form.success,
      description: "We will get back to you soon."
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    { icon: Phone, label: t.contact.info.phone, value: '+420 123 456 789' },
    { icon: Mail, label: t.contact.info.email, value: 'info@autostyle-covers.cz' },
    { icon: Clock, label: t.contact.info.hours, value: t.contact.info.hoursValue },
    { icon: MapPin, label: t.contact.info.address, value: 'Pražská 123, 110 00 Praha 1' }
  ];

  return (
    <>
      <Helmet>
        <title>{t.nav.contact} | AutoStyle Covers</title>
        <meta name="description" content={t.contact.description} />
      </Helmet>
      <Layout>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <div className="bg-card border-b border-border py-12 md:py-16">
            <div className="container mx-auto px-4 text-center">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-foreground">
                {t.contact.title}
              </h1>
              <p className="font-body text-muted-foreground mt-2 max-w-2xl mx-auto">
                {t.contact.description}
              </p>
            </div>
          </div>

          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <div className="order-2 lg:order-1">
                <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                    {t.contact.subtitle}
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-sm text-muted-foreground mb-2 block">
                          {t.contact.form.name} *
                        </label>
                        <Input 
                          required
                          placeholder="John Doe"
                          className="font-body"
                        />
                      </div>
                      <div>
                        <label className="font-body text-sm text-muted-foreground mb-2 block">
                          {t.contact.form.phone}
                        </label>
                        <Input 
                          type="tel"
                          placeholder="+420 XXX XXX XXX"
                          className="font-body"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-body text-sm text-muted-foreground mb-2 block">
                        {t.contact.form.email} *
                      </label>
                      <Input 
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="font-body"
                      />
                    </div>

                    <div>
                      <label className="font-body text-sm text-muted-foreground mb-2 block">
                        {t.contact.form.subject} *
                      </label>
                      <Input 
                        required
                        placeholder="How can we help?"
                        className="font-body"
                      />
                    </div>

                    <div>
                      <label className="font-body text-sm text-muted-foreground mb-2 block">
                        {t.contact.form.message} *
                      </label>
                      <Textarea 
                        required
                        rows={5}
                        placeholder="Tell us more..."
                        className="font-body resize-none"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full font-body font-bold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          {t.contact.form.submit}
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>

              {/* Contact Info */}
              <div className="order-1 lg:order-2 space-y-6">
                {/* Info Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactInfo.map((item, index) => (
                    <div 
                      key={index}
                      className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-body text-sm text-muted-foreground block">
                        {item.label}
                      </span>
                      <span className="font-display font-bold text-foreground">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Social Contact */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-display font-bold text-foreground mb-4">
                    Quick Contact
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      asChild 
                      className="flex-1 bg-green-600 hover:bg-green-700 font-body font-semibold"
                    >
                      <a 
                        href="https://wa.me/420123456789" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {t.contact.whatsapp}
                      </a>
                    </Button>
                    <Button 
                      asChild 
                      variant="outline"
                      className="flex-1 font-body font-semibold border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
                    >
                      <a 
                        href="https://m.me/autostylecovers" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {t.contact.messenger}
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="bg-card border border-border rounded-xl overflow-hidden h-64">
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <span className="font-body text-muted-foreground">Map Integration</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Contact;
