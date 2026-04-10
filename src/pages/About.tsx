import { BookOpen, Target, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';

const values = [
  {
    icon: BookOpen,
    title: 'সাশ্রয়ী মূল্যে বই',
    description: 'আমরা বিশ্বাস করি শিক্ষার সুযোগ সবার জন্য। তাই আমাদের বইয়ের দাম সাধ্যের মধ্যে রাখি।',
  },
  {
    icon: Target,
    title: 'মান নিশ্চিত',
    description: 'প্রতিটি বই ১০০% ফ্রেশ প্রিন্ট। কোনো পুরাতন স্টক বা নিম্নমানের কাগজ ব্যবহার করি না।',
  },
  {
    icon: Users,
    title: 'গ্রাহক সন্তুষ্টি',
    description: 'আমাদের প্রতিটি গ্রাহকই আমাদের কাছে গুরুত্বপূর্ণ। সমস্যা হলে সমাধান দিতে সবসময় প্রস্তুত।',
  },
  {
    icon: Award,
    title: 'বিশ্বস্ত সেবা',
    description: 'দীর্ঘদিন ধরে বাংলাদেশে বই ও প্রিন্টিং সেবা দিয়ে আসছি বিশ্বস্ততার সাথে।',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              আমাদের সম্পর্কে
            </h1>
            <p className="text-lg text-muted-foreground">
              স্বপ্ন বুকস হাউস - সাধ্যের মধ্যে স্বপ্নের বই
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">আমাদের গল্প</h2>
            <div className="prose prose-lg text-muted-foreground space-y-4">
              <p>
                স্বপ্ন বুকস হাউস শুরু হয়েছিল একটি সাধারণ কিন্তু শক্তিশালী বিশ্বাস থেকে - 
                প্রতিটি মানুষের হাতে বই পৌঁছানো উচিত, দাম যেন বাধা না হয়।
              </p>
              <p>
                আমরা লক্ষ্য করেছিলাম যে অনেক শিক্ষার্থী ও পাঠক বইয়ের উচ্চ মূল্যের কারণে 
                পড়তে পারছেন না। তাই আমরা শুরু করলাম প্রিন্ট-অন-ডিমান্ড সার্ভিস, যেখানে 
                গ্রাহকরা তাদের প্রয়োজনীয় বই সাশ্রয়ী মূল্যে পেতে পারেন।
              </p>
              <p>
                আজ আমরা গর্বিত যে হাজারো পাঠকের কাছে বই পৌঁছে দিতে পেরেছি। 
                আমাদের যাত্রা চলছে এবং আরও অনেক দূর যেতে হবে।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">আমাদের মূল্যবোধ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">আমাদের মিশন</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            "প্রতিটি বাংলাদেশি পাঠকের হাতে মানসম্মত বই পৌঁছে দেওয়া, 
            এমন মূল্যে যা সবার সাধ্যের মধ্যে।"
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default About;
