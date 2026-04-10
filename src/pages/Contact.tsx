import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message with form data
    const whatsappMessage = encodeURIComponent(
      `📧 *যোগাযোগ ফর্ম থেকে বার্তা*\n\n👤 নাম: ${name}\n📩 ইমেইল: ${email}\n\n💬 বার্তা:\n${message}`
    );
    
    window.open(`https://wa.me/8801872802567?text=${whatsappMessage}`, '_blank');
    
    toast({
      title: 'WhatsApp খোলা হচ্ছে!',
      description: 'আপনার বার্তা WhatsApp এ পাঠানোর জন্য প্রস্তুত।',
    });
    
    // Reset form
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleDirectWhatsApp = () => {
    window.open('https://wa.me/8801872802567', '_blank');
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              যোগাযোগ করুন
            </h1>
            <p className="text-lg text-muted-foreground">
              যেকোনো প্রশ্ন বা অর্ডারের জন্য আমাদের সাথে যোগাযোগ করুন
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">যোগাযোগের তথ্য</h2>
                <div className="space-y-4">
                  <a
                    href="https://wa.me/8801872802567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">WhatsApp / ফোন</p>
                      <p className="text-muted-foreground">+880 1872-802567</p>
                    </div>
                  </a>

                  <a
                    href="mailto:shopnobookshouse@gmail.com"
                    className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">ইমেইল</p>
                      <p className="text-muted-foreground">shopnobookshouse@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">সেবার সময়</p>
                      <p className="text-muted-foreground">সকাল ১০টা - রাত ১০টা</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Info */}
              <Card className="border-0 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">ডেলিভারি চার্জ</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• ঢাকার ভিতরে: <strong className="text-foreground">৬০ টাকা</strong></li>
                        <li>• ঢাকার বাইরে: <strong className="text-foreground">১২০ টাকা</strong></li>
                        <li>• ডেলিভারি সময়: ৩-৫ কার্যদিবস</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick WhatsApp Button */}
              <Button size="lg" className="w-full bg-green-600 hover:bg-green-700" onClick={handleDirectWhatsApp}>
                <MessageCircle className="w-5 h-5 mr-2" />
                সরাসরি WhatsApp এ মেসেজ করুন
              </Button>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">মেসেজ পাঠান</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">আপনার নাম</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="নাম লিখুন"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">ইমেইল</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">আপনার বার্তা</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="আপনার প্রশ্ন বা অর্ডারের বিবরণ লিখুন..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  WhatsApp এ পাঠান
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
