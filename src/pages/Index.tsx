import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Truck, Wallet, Sparkles, Calculator, Palette, Shield, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import Layout from '@/components/layout/Layout';

const features = [
  {
    icon: Sparkles,
    title: '১০০% ফ্রেশ প্রিন্ট',
    description: 'প্রতিটি বই নতুন করে প্রিন্ট করা হয়, পুরাতন স্টক নয়।',
  },
  {
    icon: Wallet,
    title: 'স্টুডেন্ট বাজেট',
    description: 'সাধ্যের মধ্যে সেরা মানের বই ও প্রিন্টিং সেবা।',
  },
  {
    icon: Truck,
    title: 'সারা দেশে ডেলিভারি',
    description: 'ঢাকায় ৬০ টাকা, ঢাকার বাইরে ১২০ টাকায় ডেলিভারি।',
  },
];

const popularGenres = [
  { name: 'মাঙ্গা', icon: '📚' },
  { name: 'ইংরেজি সাহিত্য', icon: '📖' },
  { name: 'লাইট নভেল', icon: '✨' },
  { name: 'ইতিহাস', icon: '🧙‍♂️' },
  { name: 'রোমান্স', icon: '💕' },
  { name: 'মিথলজি', icon: '⚔️' },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              সাধ্যের মধ্যে{' '}
              <span className="text-primary">স্বপ্নের বই</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              ১০০% ফ্রেশ প্রিন্ট, স্টুডেন্ট-ফ্রেন্ডলি দামে। মাঙ্গা, কবিতা, সাহিত্যতসহ যেকোনো বই প্রিন্ট করুন। অনলাইনে অর্ডার করে যেকোনো বই ও প্রিন্টিং পাবেন নায্যমূল্যে। ঢাকা ও ঢাকার বাইরে যেকোনো জায়গায় ক্যাশ অন হোম ডেলিভারি দিচ্ছি। বাংলাদেশের সবচেয়ে নির্ভরযোগ্য বই ডেলিভারির ই শপ।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/boi-somoho">
                  <BookOpen className="w-5 h-5 mr-2" />
                  বই সমূহ দেখুন
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/custom-print">
                  কাস্টম প্রিন্ট করুন
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Book Showcase Carousel */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">আমাদের প্রিন্ট করা বই</h2>
            <p className="text-muted-foreground">আমরা যে ধরনের বই প্রিন্ট করে থাকি তার কিছু নমুনা</p>
          </div>

          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {[
                  { id: 1, title: "মাঙ্গা কমিক্স", image: "https://d28hgpri8am2if.cloudfront.net/book_images/cvr9781569319017_9781569319017_hr.jpg" },
                  { id: 2, title: "Himu", image: "https://m.media-amazon.com/images/I/41d1K1wsnCL._SY445_SX342_.jpg" },
                  { id: 3, title: "Bishad_Sindhu", image: "https://ds.rokomari.store/rokomari110/ProductNew20190903/260X372/Bishad_Sindhu-Mir_Mosharrof_Hossain-7f7bc-6588.jpg" },
                  { id: 4, title: "1984", image: "https://m.media-amazon.com/images/I/715WdnBHqYL._SL1500_.jpg" },
                  { id: 5, title: "Animal Farm", image: "https://m.media-amazon.com/images/I/517hB8Wy3-L._SL1186_.jpg" },
                  { id: 6, title: "The Atomic Habits", image: "https://m.media-amazon.com/images/I/71rViQ9O-LL._SL1500_.jpg" },
                  { id: 7, title: "Vagabond", image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421577449/vagabond-vol-37-9781421577449_hr.jpg" },
                  { id: 8, title: "Chander Pahar", image: "https://m.media-amazon.com/images/I/A1CYrbGVZFL._SL1500_.jpg" },
                   { id: 9, title: "The Odyssey", image: "https://pictures.abebooks.com/isbn/9781710965988-us.jpg" },
                    { id: 10, title: "Spider-Man", image: "https://cdn.marvel.com/u/prod/marvel/i/mg/c/10/633cefa06d1f4/clean.jpg" },
                     { id: 11, title: "হাজার বছর ধরে", image: "https://d1jpltibqvso3j.cloudfront.net/images/product/4000/3361/250X360/3361.png" },
                      { id: 12, title: "আরেক ফাল্গুন", image: "https://d1jpltibqvso3j.cloudfront.net/images/product/4000/3362/250X360/3362.png" },
                       { id: 13, title: "বরফ গলা নদী", image: "https://d1jpltibqvso3j.cloudfront.net/images/product/4000/3359/250X360/3359.png" },
                       { id: 14, title: "Naruto", image: "https://tse3.mm.bing.net/th/id/OIP.J_yrWphDFTk_LL2fMIyOcAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
                       { id: 15, title: "Death Note", image: "https://imgv2-1-f.scribdassets.com/img/document/431891452/original/30c2512173/1716253258?v=1" },
                      { id: 16, title: "রহস্যে ঘেরা হিমালয়", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/11/Rahasye-Ghera-Himalay.jpg.webp" },
{ id: 17, title: "Berserk", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30002-Cul4OeN7bYtn.jpg" },
{ id: 18, title: "ইসলাম ও আধুনিকতা", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/11/Islam-O-Ahunikota.jpg.webp" },
{ id: 19, title: "Chainsaw Man", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx105778-euxXZEIfDY2u.png" },
{ id: 20, title: "Henry VI (Part 1, 2, 3)", image: "https://www.ebanglalibrary.com/wp-content/uploads/2023/04/Henry-VI-1-200x300.jpg" },
{ id: 21, title: "রিচ ড্যাড পুওর ড্যাড", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2024/06/Rich-Dad-Poor-Dad.jpg.webp" },
{ id: 22, title: "Golden Kamuy", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86559-Y4xDmoz4ud43.jpg" },
{ id: 23, title: "কথাকলি কোথায়?", image: "https://www.ebanglalibrary.com/wp-content/uploads/2021/12/Kothakoli-Kothay.jpg" },
{ id: 24, title: "দ্য মিরাকল মর্নিং", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2024/05/The-MIracle-Morning.jpg.webp" },
{ id: 25, title: "Made in Abyss", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86551-0EzmsMZiPSu9.jpg" },
{ id: 26, title: "দুচাকায় দুনিয়া", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/09/Du-Chakar-Duniya-BImal-Mukharji-200x300.jpg.webp" },
{ id: 27, title: "কিয়ামতের ভয়াবহতা ও তারপর", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/10/kiyamoter-voyabohota.jpg.webp" },
{ id: 28, title: "The Sign of the Four", image: "https://www.ebanglalibrary.com/wp-content/uploads/2023/04/The_Sign_of_Four_cover_1892-1-200x300.jpg" },
{ id: 29, title: "Blue Period", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx107237-tyQXghsKmE0t.jpg" },
{ id: 30, title: "নির্বাসিতের আত্মকথা", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/08/Nirbasiter-Atmakotha.jpg.webp" },
{ id: 31, title: "পায়ের তলায় সর্ষে ১", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2024/03/Payer-Tolay-Sorshe-1-200x300.jpg.webp" },
{ id: 32, title: "Dorohedoro", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx31133-Jx6map3Oidz1.png" },
{ id: 33, title: "জান্নাতী ২০ রমণী", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/09/Jannati-20-Ramani.jpg.webp" },
{ id: 34, title: "মাই জার্নি : স্বপ্নকে বাস্তবতা প্রদান", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/08/APJ-My-Journey-200x300.jpg.webp" },
{ id: 35, title: "Oyasumi Punpun", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx34632-5xMDkx3pXsEh.png" },
{ id: 36, title: "ফকির বাউল তন্ত্রের ডায়েরি", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2024/04/Fakir-Baul-Tantrer-Diary-200x300.jpg.webp" },
{ id: 37, title: "ইসলাম ও বিজ্ঞান", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/11/Islam-O-Biggan.jpg.webp" },
{ id: 38, title: "দুশ্চিন্তামুক্ত নতুন জীবন", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2019/10/Duschinta-Mukta-Natun-Jiban-Dale-Carnegie-200x300.jpg.webp" },
{ id: 39, title: "Grand Blue", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx87395-axsA49kSZp72.jpg" },
{ id: 40, title: "মহান বদরের যুদ্ধ", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/05/Mohan-Badarer-Juddha.jpg.webp" },
{ id: 41, title: "ভ্রমণ সমগ্র ১", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/07/Bhromon-Samagra-1-Nabanita-Deb-Sen-200x300.jpg.webp" },
{ id: 42, title: "সুখ-সমৃদ্ধি", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2022/02/Sukh-Samriddhi-BIdyut-Mitra-200x300.jpg.webp" },
{ id: 43, title: "Koe no Katachi", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx85135-11OOnyaqV71k.png" },
{ id: 44, title: "হিউয়েন সাঙের দেখা ভারত", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/07/Hiuen-Tsang-er-Dekha-Bharat-200x300.jpg.webp" },
{ id: 45, title: "আল-বিদায়া ওয়ান নিহায়া - ১", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2017/04/Al-Bidayah-wan-Nihayah-1.jpg.webp" },
{ id: 46, title: "The Winter’s Tale", image: "https://www.ebanglalibrary.com/wp-content/uploads/2023/04/The-Winters-Tale-1-200x300.jpg" },
{ id: 47, title: "Chihayafuru", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx43245-Ied8R99LH3u6.jpg" },
{ id: 48, title: "করুণা তোমার কোন পথ দিয়ে", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/05/Karuna-Tomar-Kon-Poth-Diye-200x300.jpg.webp" },
{ id: 49, title: "নবীদের সংগ্রামী জীবন", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/10/Nabider-Sangrami-Jiban.jpg.webp" },
{ id: 50, title: "লাভ ক্যান্ডি", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2022/12/love-candy.jpg.webp" },
{ id: 51, title: "মজন্তালী সরকার", image: "https://www.ebanglalibrary.com/wp-content/uploads/2025/11/Majantali-Sarkar.jpg" },
{ id: 52, title: "Vinland Saga", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30642-0mjRDkf4THpo.jpg" },
{ id: 53, title: "ইগনাইটেড মাইন্ডস", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2022/06/Ignaited-Minds-200x300.jpg.webp" },
{ id: 54, title: "হোটেল গ্রেভার ইন", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2024/03/Hotel-Graver-Inn-200x300.jpg.webp" },
{ id: 55, title: "স্পেনীয় মুসলমান সভ্যতা", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/09/Spane-Muslim-Sabhyata.jpg.webp" },
{ id: 56, title: "টার্নিং পয়েন্টস : এ জার্নি থ্র চ্যালেঞ্জেস", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/08/APJ-Turning-Points-200x300.jpg.webp" },
{ id: 57, title: "মরু ঝরনা", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/10/Maru-Jhorna.jpg.webp" },
{ id: 58, title: "GTO", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30336-KWTPMwsNTeSa.png" },
{ id: 59, title: "পালামৌ", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/05/Palamou-200x300.jpg.webp" },
{ id: 60, title: "আমি চঞ্চল হে", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/08/Ami-Chanchal-He.jpg.webp" },
{ id: 61, title: "The Merchant of Venice", image: "https://www.ebanglalibrary.com/wp-content/uploads/2023/04/The-Merchant-of-Venice-1-200x300.jpg" },
{ id: 62, title: "আত্ম-উন্নয়ন", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2023/06/Atma-Unnayan-Bidyut-Mitra-200x300.jpg.webp" },
{ id: 63, title: "ইবনে বতুতার সফরনামা", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2022/05/Ibne-Babutar-Safarnama-200x300.jpg.webp" },
{ id: 64, title: "ক্রুসেড ৩০ - মহাসময়", image: "https://cdn.ebanglalibrary.com/wp-content/uploads/2025/07/Crusade-Series-30.jpg.webp" },
{ id: 65, title: "Yokohama Kaidashi Kikou", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b30004-k0YUnO94IB4x.jpg" },
                ].map((book) => (
                  <CarouselItem key={book.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <div className="p-1">
                      <Card className="overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 hover:scale-105">
                        <CardContent className="p-0">
                          <div className="aspect-[3/4] relative overflow-hidden">
                            <LazyLoadImage
                              src={book.image}
                              alt={book.title}
                              effect="blur"
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                              placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+"
                              onContextMenu={(e) => e.preventDefault()}
                              onDragStart={(e) => e.preventDefault()}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full hover:translate-y-0 transition-transform duration-300">
                              <h3 className="font-semibold text-sm">{book.title}</h3>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/genre">
                আরও দেখুন
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-card hover:shadow-soft transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Genres Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">আমরা যা প্রিন্ট করি</h2>
            <p className="text-muted-foreground">জনপ্রিয় জেনার সমূহ</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {popularGenres.map((genre, index) => (
              <Link
                key={index}
                to="/genre"
                className="flex items-center gap-2 bg-card px-5 py-3 rounded-full shadow-card hover:shadow-soft transition-all hover:scale-105"
              >
                <span className="text-xl">{genre.icon}</span>
                <span className="font-medium text-foreground">{genre.name}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Button variant="link" asChild>
              <Link to="/genre">
                সব জেনার দেখুন
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Additional Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">কেন আমাদের বেছে নেবেন?</h2>
            <p className="text-muted-foreground">আপনার বই প্রিন্টিং এর জন্য সেরা সেবা</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">কাস্টম সাইজ</h3>
                <p className="text-sm text-muted-foreground">A5, B5, A4 সহ যেকোনো সাইজে আপনার বই প্রিন্ট করুন</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">হাই কোয়ালিটি প্রিন্ট</h3>
                <p className="text-sm text-muted-foreground">আধুনিক প্রিন্টিং টেকনোলজি দিয়ে সেরা মানের আউটপুট</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">দ্রুত ডেলিভারি</h3>
                <p className="text-sm text-muted-foreground">অর্ডার কনফার্মেশনের ২-৩ দিনের মধ্যে ডেলিভারি</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">সাশ্রয়ী মূল্য</h3>
                <p className="text-sm text-muted-foreground">স্টুডেন্ট ফ্রেন্ডলি দামে প্রিমিয়াম কোয়ালিটি</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">কালার এবং ব্ল্যাক অ্যান্ড হোয়াইট</h3>
                <p className="text-sm text-muted-foreground">আপনার পছন্দ অনুসারে কালার বা সাদা-কালো প্রিন্ট</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">গুণগত মানের গ্যারান্টি</h3>
                <p className="text-sm text-muted-foreground">প্রতিটি বইয়ের মান পরীক্ষা করে তবেই ডেলিভারি</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">২৪/৭ সাপোর্ট</h3>
                <p className="text-sm text-muted-foreground">যেকোনো সময় আপনার প্রশ্নের উত্তর পান</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-soft transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">বিশেষ ছাড়</h3>
                <p className="text-sm text-muted-foreground">বাল্ক অর্ডার এবং স্টুডেন্টদের জন্য বিশেষ ছাড়</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Price Calculator CTA Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-3">প্রিন্টিং খরচ হিসাব করুন</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              আপনার বইয়ের স্পেসিফিকেশন দিন, তাৎক্ষণিক মূল্য দেখুন। আমাদের বিস্তারিত মূল্য তালিকা দেখুন।
            </p>
            <Button size="lg" asChild>
              <Link to="/pricing">
                <Calculator className="w-5 h-5 mr-2" />
                মূল্য ক্যালকুলেটর দেখুন
              </Link>
            </Button>
          </div>
        </div>
      </section>


      {/* Book Showcase Carousel */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">আমাদের প্রিন্ট করা মাঙ্গা</h2>
            <p className="text-muted-foreground">উচ্চমানের জাপানি মাঙ্গা প্রিন্ট - ফুল কালার ও ব্ল্যাক অ্যান্ড হোয়াইট</p>
          </div>

          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {[
                 
                
 { id: 16, title: "One Piece", image: "https://dw9to29mmj727.cloudfront.net/products/1421524309.jpg" },
{ id: 17, title: "Naruto", image: "https://i.pinimg.com/736x/a7/1a/14/a71a14de43d5a764eee1352a7ed2a7dd.jpg" },
{ id: 18, title: "Attack on Titan", image: "https://tse4.mm.bing.net/th/id/OIP.6fIV7Y38n32OK9Rs0PKngAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
{ id: 19, title: "Death Note", image: "https://dw9to29mmj727.cloudfront.net/products/1421501686.jpg" },
{ id: 20, title: "Fullmetal Alchemist", image: "https://dw9to29mmj727.cloudfront.net/products/1591161339.jpg" },
{ id: 21, title: "Demon Slayer", image: "https://dw9to29mmj727.cloudfront.net/products/1974700526.jpg" },
{ id: 22, title: "Jujutsu Kaisen", image: "https://i.pinimg.com/originals/4f/a2/8e/4fa28e826833aeb818695a94278e7559.jpg" },
{ id: 23, title: "Berserk", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30002-Cul4OeN7bYtn.jpg" },
{ id: 24, title: "ONE PIECE", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30013-BeslEMqiPhlk.jpg" },
{ id: 25, title: "MONSTER", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30001-Knby7l1jevE7.jpg" },
{ id: 26, title: "Vinland Saga", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30642-0mjRDkf4THpo.jpg" },
{ id: 27, title: "Houseki no Kuni", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74489-5HtDCFfut8Be.jpg" },
{ id: 28, title: "Grand Blue", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx87395-axsA49kSZp72.jpg" },
{ id: 29, title: "Haikyuu!!", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx65243-mR4MnJFmfaOF.png" },
{ id: 30, title: "Ashita no Joe", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx31303-l21HJn9AXl7w.jpg" },
{ id: 31, title: "Oyasumi Punpun", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx34632-5xMDkx3pXsEh.png" },
{ id: 32, title: "Dungeon Meshi", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86082-MXizJxzbijdd.jpg" },
{ id: 33, title: "Koe no Katachi", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx85135-11OOnyaqV71k.png" },
{ id: 34, title: "Sousou no Frieren", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx118586-CXKgWikBFQgS.jpg" },
{ id: 35, title: "Tian Guan Ci Fu", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx112275-fh0u5cH2qB5b.jpg" },
{ id: 36, title: "Kusuriya no Hitorigoto", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx99026-5Eg650WAd9Rj.jpg" },
{ id: 37, title: "GTO", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30336-KWTPMwsNTeSa.png" },
{ id: 38, title: "Chihayafuru", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx43245-Ied8R99LH3u6.jpg" },
{ id: 39, title: "Golden Kamuy", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86559-Y4xDmoz4ud43.jpg" },
{ id: 40, title: "Blue Period", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx107237-tyQXghsKmE0t.jpg" },
{ id: 41, title: "Chainsaw Man", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx105778-euxXZEIfDY2u.png" },
{ id: 42, title: "Mushishi", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30418-8unnG2Y01lXX.jpg" },
{ id: 43, title: "One Punch-Man", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74347-sZpmNJ5xLwRK.jpg" },
{ id: 44, title: "Made in Abyss", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86551-0EzmsMZiPSu9.jpg" },
{ id: 45, title: "Fruits Basket", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30102-MJuQ0e0k2CgU.png" },
{ id: 46, title: "MONSTER", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30001-Knby7l1jevE7.jpg" },
{ id: 47, title: "Death Note", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30021-FE6kmrfpuKyb.jpg" },
{ id: 48, title: "Billy Bat", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx41054-Uje20Y9Q0Rmc.jpg" },
{ id: 49, title: "Boku dake ga Inai Machi", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx69325-17ud19Cg0xIO.jpg" },
{ id: 50, title: "Summer Time Render", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx102989-m8Dy8aSLcHLS.png" },
{ id: 51, title: "Yakusoku no Neverland", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx87423-gPNtu8QbGped.jpg" },
{ id: 52, title: "Tomie", image: "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30912-LzqytEFBrqUM.jpg" },               
                ].map((book) => (
                  <CarouselItem key={book.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <div className="p-1">
                      <Card className="overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 hover:scale-105">
                        <CardContent className="p-0">
                          <div className="aspect-[3/4] relative overflow-hidden">
                            <LazyLoadImage
                              src={book.image}
                              alt={book.title}
                              effect="blur"
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                              placeholderSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+"
                              onContextMenu={(e) => e.preventDefault()}
                              onDragStart={(e) => e.preventDefault()}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full hover:translate-y-0 transition-transform duration-300">
                              <h3 className="font-semibold text-sm">{book.title}</h3>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/মাঙ্গা">
                সব মাঙ্গা দেখুন
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">নিজের বই প্রিন্ট করতে চান?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            PDF ফাইল পাঠান, আমরা প্রিন্ট করে বাইন্ড করে আপনার ঠিকানায় পৌঁছে দেব।
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/custom-print">
              কাস্টম প্রিন্ট শুরু করুন
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;