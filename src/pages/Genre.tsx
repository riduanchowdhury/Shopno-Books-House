import { useParams, Link } from 'react-router-dom';
import { BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import Layout from '@/components/layout/Layout';
import { books, genreNames } from '@/data/books';

const genres = [
  {
    id: 'মাঙ্গা',
    name: 'মাঙ্গা',
    description: 'জাপানি কমিক্স - অ্যাকশন, রোমান্স, ফ্যান্টাসি সব ধরনের মাঙ্গা প্রিন্ট করি',
    icon: '📚',
    popular: true,
  },
  {
    id: 'লাইট নোভেল',
    name: 'ওয়েব নভেল / লাইট নভেল',
    description: 'কোরিয়ান, চাইনিজ, জাপানি ওয়েব নভেল ও লাইট নভেল',
    icon: '📖',
    popular: true,
  },
  {
    id: 'ফ্যান্টাসি',
    name: 'ফ্যান্টাসি',
    description: 'জাদু, ড্রাগন, অন্য জগতের গল্প',
    icon: '🧙‍♂️',
  },
  {
    id: 'রোমান্টিক উপন্যাস',
    name: 'রোমান্স',
    description: 'প্রেম ও ভালোবাসার গল্প',
    icon: '💕',
  },
  {
    id: 'চিরায়ত উপন্যাস',
    name: 'চিরায়ত উপন্যাস',
    description: 'সমাজের মূল্যবোধ, ঐতিহাসিক প্রেক্ষাপট এবং বাংলার সংস্কৃতি',
    icon: '🔥',
  },
  {
    id: 'Horror',
    name: 'হরর',
    description: 'ভয়ংকর ও রহস্যময় গল্প',
    icon: '👻',
  },
  {
    id: 'থ্রিলার',
    name: 'থ্রিলার',
    description: 'রহস্য, সাসপেন্স ও উত্তেজনাপূর্ণ বাংলা থ্রিলার',
    icon: '🔪',
  },
  {
    id: 'অনুবাদ',
    name: 'অনুবাদ',
    description: 'বিদেশি ভাষায় লেখা কোনো বইয়ের বাংলা ভাষায় করা সংস্কর',
    icon: '🚀',
  },
  {
    id: 'Slice of Life',
    name: 'স্লাইস অফ লাইফ',
    description: 'দৈনন্দিন জীবনের গল্প',
    icon: '🏠',
  },
  {
    id: 'গবেষণা',
    name: 'গবেষণা',
    description: 'বিভিন্ন বিষয়ের উপর গভীর গবেষণামূলক বই',
    icon: '🔬',
  },
  {
    id: 'দর্শন',
    name: 'দর্শন',
    description: 'দর্শনশাস্ত্র ও জীবনদর্শন সম্পর্কিত বই',
    icon: '💭',
  },
  {
    id: 'লাইট নোভেল',
    name: 'লাইট নোভেল',
    description: 'হাই স্কুল এবং মিডল স্কুলের শিক্ষার্থীদের জন্যে',
    icon: '🔍',
  },
  {
    id: 'ইতিহাস',
    name: 'ঐতিহাসিক',
    description: 'ইতিহাস ভিত্তিক গল্প ও উপন্যাস',
    icon: '🏛️',
  },
  
  {
    id: 'উপন্যাস',
    name: 'উপন্যাস',
    description: 'বাংলা ক্লাসিক ও আধুনিক উপন্যাস',
    icon: '📕',
  },
  {
    id: 'বাংলা সাহিত্য',
    name: 'বাংলা সাহিত্য',
    description: 'বাংলা ক্লাসিক সাহিত্য ও উপন্যাস',
    icon: '✍️',
  },
  {
    id: 'ইংরেজি সাহিত্য',
    name: 'ইংরেজি সাহিত্য',
    description: 'বিশ্বখ্যাত ইংরেজি ক্লাসিক ও সমকালীন বই',
    icon: '📗',
  },
  {
    id: 'উন্নয়নমূলক বই',
    name: 'উন্নয়নমূলক বই',
    description: 'সেল্ফ-হেল্প, মোটিভেশনাল ও ব্যক্তিত্ব উন্নয়ন',
    icon: '🌱',
  },
  {
    id: 'ভ্রমণ',
    name: 'ভ্রমণ',
    description: 'দেশ-বিদেশের ভ্রমণ কাহিনী ও ডায়েরি',
    icon: '🗺️',
  },
  {
    id: 'ইসলামিক বই',
    name: 'ইসলামিক বই',
    description: 'ইসলামী জীবনদর্শন, সীরাত, হাদীস ও তাফসীর',
    icon: '🕌',
  },
  {
    id: 'কবিতা',
    name: 'কবিতা',
    description: 'কবিতা ও সাহিত্যের বই',
    icon: '📚',
  },
  {
    id: 'জীবনী',
    name: 'জীবনী',
    description: 'উল্লেখযোগ্য ব্যক্তির জীবনের গুরুত্বপূর্ণ ঘটনা',
    icon: '📝',
  },
];

const Genre = () => {
  const { id } = useParams();

  if (id) {
    const genreBooks = books.filter(b => b.genre === id);
    if (genreBooks.length === 0) {
      return (
        <Layout>
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center">No books found in this genre</h1>
          </div>
        </Layout>
      );
    }

    const handleOrder = (bookTitle: string) => {
      const message = `Hello, I want to order: ${bookTitle}`;
      const whatsappUrl = `https://wa.me/8801872802567?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    };

    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-center mb-8">{genreNames[id] || id}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {genreBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <LazyLoadImage
                    src={book.cover}
                    alt={book.title}
                    effect="blur"
                    className="w-full aspect-[3/4] object-cover rounded mb-4"
                    placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                  <h3 className="font-semibold text-sm mb-2">{book.title}</h3>
                  {book.author && (
                    <p className="text-xs text-muted-foreground mb-2">by {book.author}</p>
                  )}
                  {book.price && (
                    <p className="text-sm font-medium text-primary mb-4">৳{book.price}</p>
                  )}
                  <Button
                    onClick={() => handleOrder(book.title || 'Book')}
                    className="w-full"
                  >
                    Order
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  // Main genre list page
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            আমরা যে ধরনের বই প্রিন্ট করি
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            আপনার পছন্দের যেকোনো জেনারের বই আমরা প্রিন্ট করে দিই। মাঙ্গা থেকে নভেল, ওয়েব সিরিজ থেকে একাডেমিক নোটস - সব কিছু।
          </p>
        </div>

        {/* Featured Genres */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">সবচেয়ে জনপ্রিয়</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {genres.filter(g => g.popular).map((genre) => (
              <Link to={`/genre/${genre.id}`} key={genre.id}>
                <Card className="border-2 border-primary/20 bg-primary/5 hover:border-primary/40 hover:shadow-lg transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{genre.icon}</span>
                      <div>
                        <h3 className="font-bold text-lg text-foreground mb-1">{genre.name}</h3>
                        <p className="text-sm text-muted-foreground">{genre.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* All Genres */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">সব জেনার</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {genres.filter(g => !g.popular).map((genre) => (
              <Link to={`/genre/${genre.id}`} key={genre.id}>
                <Card className="hover:shadow-card hover:border-primary/30 transition-all cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{genre.icon}</span>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{genre.name}</h3>
                        <p className="text-sm text-muted-foreground">{genre.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center bg-muted rounded-xl p-8">
          <h3 className="text-xl font-bold text-foreground mb-2">আপনার বই প্রিন্ট করতে চান?</h3>
          <p className="text-muted-foreground mb-4">
            উপরের যেকোনো জেনারের বই আমরা প্রিন্ট করি। কাস্টম প্রিন্ট পেজে গিয়ে অর্ডার দিন!
          </p>
          <Link 
            to="/custom-print" 
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            কাস্টম প্রিন্ট করুন
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Genre;