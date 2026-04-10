import { FileText, Upload, CreditCard, Truck, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import PriceCalculator from '@/components/PriceCalculator';

const steps = [
  {
    icon: FileText,
    title: 'PDF প্রস্তুত করুন',
    description: 'আপনার বইয়ের PDF ফাইল তৈরি করুন। সঠিক মার্জিন ও ফরম্যাট নিশ্চিত করুন।',
  },
  {
    icon: Upload,
    title: 'WhatsApp এ পাঠান',
    description: 'আমাদের WhatsApp নম্বরে PDF ফাইল পাঠান স্পেসিফিকেশন সহ।',
  },
  {
    icon: CreditCard,
    title: 'পেমেন্ট করুন',
    description: 'bKash/Nagad এ পেমেন্ট করুন। কনফার্মেশন পেলেই কাজ শুরু।',
  },
  {
    icon: Truck,
    title: 'ডেলিভারি নিন',
    description: '৩-৫ কার্যদিবসের মধ্যে আপনার ঠিকানায় পৌঁছে যাবে।',
  },
];

const pricingTable = [
  { type: '৭০ জিএসএম সাদা', a5: '০.৬০', b5: '০.৯০', a4: '১.২০' },
  { type: '৮০ জিএসএম সাদা', a5: '০.৭০', b5: '১.২০', a4: '১.৪০' },
  { type: '৮০ জিএসএম ক্রিম', a5: '০.৮০', b5: '১.৪০', a4: '১.৫০' },
];

const CustomPrint = () => {
  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      '🖨️ কাস্টম প্রিন্ট সম্পর্কে জানতে চাই।\n\nআমার বইয়ের বিবরণ:\n- পৃষ্ঠা সংখ্যা:\n- সাইজ:\n- কাগজের ধরণ:\n- বাইন্ডিং:'
    );
    window.open(`https://wa.me/8801872802567?text=${message}`, '_blank');
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              কাস্টম প্রিন্ট সার্ভিস
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              আপনার নিজের বই, নোটস, থিসিস প্রিন্ট করুন সাশ্রয়ী মূল্যে। 
              PDF পাঠান, বাকিটা আমাদের উপর ছেড়ে দিন।
            </p>
            <Button size="lg" onClick={handleWhatsAppContact}>
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp এ যোগাযোগ করুন
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">কিভাবে কাজ করে?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                      {index + 1}
                    </div>
                    <step.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">মূল্য তালিকা</h2>
          <p className="text-center text-muted-foreground mb-10">সাদা-কালো প্রিন্ট (প্রতি পৃষ্ঠা)</p>
          
          <div className="max-w-3xl mx-auto overflow-x-auto">
            <table className="w-full bg-card rounded-lg shadow-card overflow-hidden">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 text-left">কাগজের ধরণ</th>
                  <th className="px-6 py-4 text-center">A5 (উপন্যাস)</th>
                  <th className="px-6 py-4 text-center">B5 (মিডিয়াম)</th>
                  <th className="px-6 py-4 text-center">A4 (নোটস)</th>
                </tr>
              </thead>
              <tbody>
                {pricingTable.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-muted/30' : ''}>
                    <td className="px-6 py-4 font-medium">{row.type}</td>
                    <td className="px-6 py-4 text-center">৳{row.a5}</td>
                    <td className="px-6 py-4 text-center">৳{row.b5}</td>
                    <td className="px-6 py-4 text-center">৳{row.a4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

         
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">খরচ হিসাব করুন</h2>
          <p className="text-center text-muted-foreground mb-10">আপনার প্রিন্টিং খরচ তাৎক্ষণিক জেনে নিন</p>
          <PriceCalculator />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">প্রস্তুত?</h2>
          <p className="text-primary-foreground/80 mb-8">
            এখনই WhatsApp এ যোগাযোগ করুন এবং আপনার বই প্রিন্টের অর্ডার দিন
          </p>
          <Button size="lg" variant="secondary" onClick={handleWhatsAppContact}>
            <MessageCircle className="w-5 h-5 mr-2" />
            +880 1872-802567
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default CustomPrint;
