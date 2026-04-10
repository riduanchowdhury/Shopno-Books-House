import { Link } from 'react-router-dom';
import { BookOpen, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="font-bold text-lg">স্বপ্ন বুকস হাউস</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              সাধ্যের মধ্যে স্বপ্নের বই। ১০০% ফ্রেশ প্রিন্ট, সাশ্রয়ী মূল্যে। অনলাইনে অর্ডার করে যেকোনো বই ও প্রিন্টিং পাবেন নায্যমূল্যে। ঢাকা ও ঢাকার বাইরে যেকোনো জায়গায় ক্যাশ অন হোম ডেলিভারি দিচ্ছি। বাংলাদেশের সবচেয়ে নির্ভরযোগ্য বই ডেলিভারির ই শপ।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">দ্রুত লিংক</h4>
            <div className="flex flex-col gap-2">
              <Link to="/boi-somoho" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                বইসমূহ
              </Link>
              <Link to="/custom-print" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                কাস্টম প্রিন্ট
              </Link>
              <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                আমাদের সম্পর্কে
              </Link>
              <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                যোগাযোগ
              </Link>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold mb-4">নীতিমালা</h4>
            <div className="flex flex-col gap-2">
              <Link to="/privacy-policy" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                গোপনীয়তা নীতি
              </Link>
              <Link to="/refund-policy" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                ফেরত নীতি
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">যোগাযোগ</h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/8801872802567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Phone className="w-4 h-4" />
                +880 1872-802567
              </a>
              <a
                href="mailto:shopnobookshouse@gmail.com"
                className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                shopnobookshouse@gmail.com
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>বানিজ্য বিতান সুপার মার্কেট, নীলক্ষেত, ঢাকা</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} স্বপ্ন বুকস হাউস। সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
