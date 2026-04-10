import Layout from '@/components/layout/Layout';

const PrivacyPolicy = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">গোপনীয়তা নীতি</h1>
          
          <div className="prose prose-lg text-muted-foreground space-y-6">
            <p className="text-sm text-muted-foreground">
              সর্বশেষ আপডেট: {new Date().toLocaleDateString('bn-BD')}
            </p>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">১. ভূমিকা</h2>
              <p>
                স্বপ্ন বুকস হাউস আপনার গোপনীয়তাকে অত্যন্ত গুরুত্বের সাথে বিবেচনা করে। 
                এই গোপনীয়তা নীতিতে আমরা কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার এবং সুরক্ষিত রাখি তা বর্ণনা করা হয়েছে।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">২. তথ্য সংগ্রহ</h2>
              <p>আমরা নিম্নলিখিত তথ্য সংগ্রহ করতে পারি:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>নাম ও যোগাযোগের তথ্য (ফোন নম্বর, ইমেইল)</li>
                <li>ডেলিভারি ঠিকানা</li>
                <li>অর্ডারের বিবরণ</li>
                <li>পেমেন্ট সম্পর্কিত তথ্য (শুধুমাত্র লেনদেন যাচাইয়ের জন্য)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৩. তথ্য ব্যবহার</h2>
              <p>আমরা আপনার তথ্য ব্যবহার করি:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>অর্ডার প্রক্রিয়াকরণ ও ডেলিভারি</li>
                <li>গ্রাহক সেবা প্রদান</li>
                <li>অর্ডার আপডেট জানানো</li>
                <li>সেবার মান উন্নয়ন</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৪. তথ্য সুরক্ষা</h2>
              <p>
                আপনার ব্যক্তিগত তথ্য সুরক্ষিত রাখতে আমরা যথাযথ প্রযুক্তিগত ও প্রশাসনিক পদক্ষেপ গ্রহণ করি। 
                আমরা আপনার তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা ভাড়া দিই না।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৫. তৃতীয় পক্ষের সেবা</h2>
              <p>
                ডেলিভারির জন্য আমরা কুরিয়ার সার্ভিস ব্যবহার করি। 
                শুধুমাত্র ডেলিভারির জন্য প্রয়োজনীয় তথ্য (নাম, ঠিকানা, ফোন) তাদের সাথে শেয়ার করা হয়।
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">৬. যোগাযোগ</h2>
              <p>
                গোপনীয়তা নীতি সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন:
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

export default PrivacyPolicy;
