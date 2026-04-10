import { Calculator } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const Pricing = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              প্রিন্টিং{' '}
              <span className="text-primary">মূল্য তালিকা</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              আমরা তিন ধরনের বই প্রিন্ট করি। মূল্য পৃষ্ঠা প্রতি এবং কাগজের ধরন, সাইজ এবং প্রিন্ট কোয়ালিটি অনুসারে পরিবর্তিত হয়।
            </p>
          </div>
        </div>
      </section>

      {/* Price List Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">মূল্য তালিকা</h2>
            <p className="text-muted-foreground">আমরা তিন ধরনের বই প্রিন্ট করি। মূল্য পৃষ্ঠা প্রতি এবং কাগজের ধরন, সাইজ এবং প্রিন্ট কোয়ালিটি অনুসারে পরিবর্তিত হয়।</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Normal Text Books */}
            <div className="bg-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                সাধারণ টেক্সট বই (সাদা-কালো প্রিন্ট)
              </h3>
              <p className="text-sm text-muted-foreground mb-4">পৃষ্ঠা প্রতি মূল্য (বাংলাদেশি টাকা - ৳)</p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">কাগজের ধরন এবং জিএসএম</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">কাগজের ধরন</th>
                          <th className="text-center py-2">A5 (Novel)</th>
                          <th className="text-center py-2">B5 (Medium)</th>
                          <th className="text-center py-2">A4 (Notes)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-2">৭০ জিএসএম সাদা</td>
                          <td className="text-center py-2">৳ ০.৬০</td>
                          <td className="text-center py-2">৳ ০.৯০</td>
                          <td className="text-center py-2">৳ ১.২০</td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2">৮০ জিএসএম সাদা</td>
                          <td className="text-center py-2">৳ ০.৭০</td>
                          <td className="text-center py-2">৳ ১.২০</td>
                          <td className="text-center py-2">৳ ১.৪০</td>
                        </tr>
                        <tr>
                          <td className="py-2">৮০ জিএসএম ক্রিম</td>
                          <td className="text-center py-2">৳ ০.৮০</td>
                          <td className="text-center py-2">৳ ১.৪০</td>
                          <td className="text-center py-2">৳ ১.৫০</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Colour Books */}
            <div className="bg-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                কালার বই
              </h3>
              <p className="text-sm text-muted-foreground mb-4">কালার পৃষ্ঠা প্রতি মূল্য (বাংলাদেশি টাকা - ৳)</p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">প্রিন্ট কোয়ালিটি</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">প্রিন্ট টাইপ</th>
                          <th className="text-center py-2">A5 সাইজ</th>
                          <th className="text-center py-2">A4 সাইজ</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="py-2">নরমাল কালার</td>
                          <td className="text-center py-2">৳ ১.২০</td>
                          <td className="text-center py-2">৳ ২.২০</td>
                        </tr>
                        <tr>
                          <td className="py-2">হাই-কোয়ালিটি ডিজিটাল</td>
                          <td className="text-center py-2">৳ ৩.৭০</td>
                          <td className="text-center py-2">৳ ৫.২০</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Manga Books */}
            <div className="bg-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                মাঙ্গা বই
              </h3>
              <p className="text-sm text-muted-foreground mb-4">প্রিন্ট টাইপ: সাদা-কালো</p>

              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">স্ট্যান্ডার্ড সাইজ</span>
                    <span className="text-primary font-semibold">A5</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span>পৃষ্ঠা প্রতি মূল্য</span>
                    <span className="text-primary font-bold text-lg">৳ ০.৮০</span>
                  </div>
                </div>
              </div>

              {/* Cover & Binding */}
              <div className="mt-6">
                <h4 className="font-medium text-foreground mb-3">কভার এবং বাইন্ডিং অপশন</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>পেপারব্যাক কভার</span>
                    <span className="font-semibold">৳ ১০০</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>হার্ডকভার</span>
                    <span className="font-semibold">৳ ২৫০</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;