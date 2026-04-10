import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import Layout from '@/components/layout/Layout';
import { books, genreNames } from '@/data/books';

const genreIcons: Record<string, string> = {
  মাঙ্গা: '📚',
  'ফ্যান্টাসি': '🧙‍♂️',
  'লেখক': '✏️',
  'Thriller Manga': '🏷️',
  'Slice of Life': '🏷️',
  'Shoujo': '🏷️',
  'Horror': '🏷️',
  action: '⚔️',
  'ওয়েব নোভেল': '📕',
   'লাইট নোভেল': '📕',
   'চিরায়ত উপন্যাস': '🔥',
   'রোমান্টিক উপন্যাস': '💕',
  'sci-fi': '🚀',
  comedy: '😂',
  // Add more as needed
};

const genreData: Record<string, { name: string; subgenres?: string[] }> = {
  মাঙ্গা: {
    name: 'মাঙ্গা',
    subgenres: [ 'Shoujo', 'Horror', 'Thriller Manga', 'Slice of Life', 'Spy x Family', 'One Punch Man', 'One Piece', 'Dandadan', 'Demon Slayer', 'Jujutsu Kaisen', 'Blue Box',  'Insomniacs After School', 'Fly Me to the Moon', 'Yona of the Dawn','Komi Cant Communicate']
  },
  'লেখক': {
    name: 'লেখক',
    subgenres: ['সৈয়দ মুজতবা আলী', 'রবীন্দ্রনাথ ঠাকুর', 'হুমায়ূন আহমেদ', 'সমরেশ মজুমদার', 'Tatsuki Fujimoto']
  },
  'ওয়েব নোভেল': {
    name: 'ওয়েব নোভেল',
     subgenres: ['Reverend Insanity', 'Shadow Slave', 'Lord of the Mysteries']
  },
  'লাইট নোভেল': {    
    name: 'লাইট নোভেল'
  },
  'ফ্যান্টাসি': {
    name: 'ফ্যান্টাসি',
  },
  'চিরায়ত উপন্যাস': {
    name: 'চিরায়ত উপন্যাস'
  },
  'রোমান্টিক উপন্যাস': {
    name: 'রোমান্টিক উপন্যাস'
  },
  'ইসলামিক বই': {
    name: 'ইসলামিক বই'
  },
  
  'বাংলা সাহিত্য': {
    name: 'বাংলা সাহিত্য'
  },
  'ইংরেজি সাহিত্য': {
    name: 'ইংরেজি সাহিত্য'
  },
  'কবিতা': {
    name: 'কবিতা'
  },
  ভ্রমণ: {
    name: 'ভ্রমণ'
  },
  
  'গবেষণা': {
    name: 'গবেষণা'
  },
  'অনুবাদ': {
    name: 'অনুবাদ'
  },
  দর্শন: { 
    name: 'দর্শন'
  },
  ইতিহাস: {
    name: 'ইতিহাস'
  },
    
  জীবনী: {
    name: 'জীবনী'
  },
  'উন্নয়নমূলক বই': {
    name: 'উন্নয়নমূলক বই'
  },
  
  // Add more as needed
};

const BoiSomoho = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [booksToShow, setBooksToShow] = useState(9); // Default to desktop
  const [expandedGenres, setExpandedGenres] = useState<Set<string>>(new Set());
  const navigate = useNavigate();

  const toggleGenre = (genre: string) => {
    setExpandedGenres(prev => {
      const newSet = new Set(prev);
      if (newSet.has(genre)) {
        newSet.delete(genre);
      } else {
        newSet.add(genre);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const checkScreenSize = () => {
      setBooksToShow(window.innerWidth < 768 ? 5 : 9); // Mobile: 5, Desktop: 9
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Update URL when search term changes
  useEffect(() => {
    if (searchTerm) {
      setSearchParams({ search: searchTerm });
    } else {
      setSearchParams({});
    }
  }, [searchTerm, setSearchParams]);

  const handleOrder = (bookTitle: string) => {
    const message = `Hello, I want to order: ${bookTitle}`;
    const whatsappUrl = `https://wa.me/8801872802567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Filter books based on search term
  const filteredBooks = books.filter(book =>
    !searchTerm ||
    (book.title && book.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (book.genre && book.genre.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (book.author && book.author.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Group filtered books by genre
  const booksByGenre = filteredBooks.reduce((acc, book) => {
    if (!acc[book.genre]) {
      acc[book.genre] = [];
    }
    acc[book.genre].push(book);
    return acc;
  }, {} as Record<string, typeof books>);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8">বই সমূহ</h1>
        
        <div className="flex">
          {/* Sidebar for genres - visible on desktop */}
          <aside className="hidden md:block w-64 pr-8 sticky top-8 h-fit">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Genres</h2>
            <ul className="space-y-2">
              {Object.entries(genreData).map(([key, data]) => (
                <li key={key}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={`/genre/${key}`}
                      className="flex items-center gap-3 p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 group flex-1"
                    >
                      <span className="text-lg">{genreIcons[key] || '📖'}</span>
                      <span className="font-medium group-hover:translate-x-1 transition-transform duration-200">{data.name}</span>
                    </Link>
                    {data.subgenres && (
                      <button
                        onClick={() => toggleGenre(key)}
                        className="p-1 rounded hover:bg-muted transition-colors"
                      >
                        {expandedGenres.has(key) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                  {data.subgenres && expandedGenres.has(key) && (
                    <ul className="ml-8 mt-2 space-y-1 max-h-80 overflow-y-auto">
                      {data.subgenres.map((sub) => (
                        <li key={sub}>
                          <Link
                            to={`/genre/${sub}`}
                            className="flex items-center gap-2 p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 text-sm"
                          >
                            <span className="text-base">{genreIcons[sub] || '📖'}</span>
                            <span>{genreNames[sub] || sub}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </aside>
          
          <main className="flex-1">
            {/* Mobile Genre Dropdown */}
            <div className="md:hidden mb-4">
              <Select onValueChange={(value) => {
                if (value) {
                  navigate(`/genre/${value}`);
                }
              }}>
                <SelectTrigger className="w-full max-w-xs mx-auto">
                  <SelectValue placeholder="Select Genre" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(genreData).map(([key, data]) => (
                    <SelectItem key={key} value={key}>
                      <span className="flex items-center gap-2">
                        <span>{genreIcons[key] || '📖'}</span>
                        <span>{data.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="বই খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
        
        {Object.entries(booksByGenre).map(([genreId, genreBooks]) => (
          <div key={genreId} className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">{genreNames[genreId] || genreId}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {genreBooks.slice(0, booksToShow).map((book) => (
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
            {genreBooks.length > booksToShow && (
              <div className="text-center mt-8">
                <Link
                  to={`/genre/${genreId}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-6 py-3 rounded-lg font-medium hover:from-primary/90 hover:to-primary/70 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <span>Check more</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        ))}
        </main>
      </div>
    </div>
    </Layout>
  );
};

export default BoiSomoho;