import Layout from '@/components/layout/Layout';

const RefundPolicy = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">ফেরত নীতি</h1>
          
          <div className="prose prose-lg text-muted-foreground space-y-6">
            <p className="text-sm text-muted-foreground">
              সর্বশেষ আপডেট: {new Date().toLocaleDateString('bn-BD')}
            </p>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">১. সাধারণ নীতি</h2>
              <p>
                স্বপ্ন বুকস হাউস গ্রাহক সন্তুষ্টিকে সর্বোচ্চ গুরুত্ব দেয়। 
                আমরা চাই প্রতিটি গ্রাহক আমাদের পণ্য ও সেবায় সন্তুষ্ট থাকুন।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">২. কখন ফেরত/বদল গ্রহণযোগ্য</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>প্রিন্টিং ত্রুটি:</strong> যদি প্রিন্টে দৃশ্যমান ত্রুটি থাকে (অস্পষ্ট, কাটা পৃষ্ঠা ইত্যাদি)</li>
                <li><strong>বাইন্ডিং সমস্যা:</strong> যদি বাইন্ডিং খুলে যায় বা ক্ষতিগ্রস্ত হয়</li>
                <li><strong>ভুল পণ্য:</strong> যদি অর্ডার করা পণ্য থেকে ভিন্ন পণ্য পাঠানো হয়</li>
                <li><strong>ডেলিভারি ক্ষতি:</strong> যদি ডেলিভারির সময় পণ্য ক্ষতিগ্রস্ত হয়</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৩. ফেরত প্রক্রিয়া</h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>পণ্য পাওয়ার <strong>৪৮ ঘন্টার</strong> মধ্যে সমস্যা জানাতে হবে</li>
                <li>সমস্যার ছবি/ভিডিও WhatsApp এ পাঠাতে হবে</li>
                <li>আমরা যাচাই করে ২৪ ঘন্টার মধ্যে সিদ্ধান্ত জানাব</li>
                <li>অনুমোদিত হলে নতুন পণ্য পাঠানো হবে অথবা টাকা ফেরত দেওয়া হবে</li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৪. যে ক্ষেত্রে ফেরত প্রযোজ্য নয়</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>গ্রাহকের দেওয়া PDF/তথ্যে ত্রুটি থাকলে</li>
                <li>ব্যক্তিগত পছন্দ না হলে (রং, ফন্ট ইত্যাদি যা PDF অনুযায়ী প্রিন্ট হয়েছে)</li>
                <li>পণ্য পাওয়ার ৪৮ ঘন্টা পর সমস্যা জানালে</li>
                <li>ব্যবহারজনিত ক্ষতি হলে</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৫. টাকা ফেরত</h2>
              <p>
                টাকা ফেরতের ক্ষেত্রে মূল পেমেন্ট মাধ্যমে (bKash/Nagad) ৩-৫ কার্যদিবসের মধ্যে ফেরত দেওয়া হবে। 
                ডেলিভারি চার্জ ফেরত প্রযোজ্য নয় (যদি না আমাদের ত্রুটি হয়)।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৬. অর্ডার বাতিল</h2>
              <p>
                প্রিন্টিং শুরু হওয়ার আগে অর্ডার বাতিল করলে সম্পূর্ণ টাকা ফেরত দেওয়া হবে। 
                প্রিন্টিং শুরু হয়ে গেলে বাতিল করা সম্ভব নয়।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৭. যোগাযোগ</h2>
              <p>
                ফেরত সংক্রান্ত যেকোনো প্রশ্নে যোগাযোগ করুন:
              </p>
              <ul className="list-none space-y-2 mt-4">
                <li>📱 WhatsApp: +880 1872-802567</li>
                <li>📧 ইমেইল: shopnobookshouse@gmail.com</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RefundPolicy;
