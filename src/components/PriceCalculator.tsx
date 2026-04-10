import { useState, useMemo } from 'react';
import { Calculator, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Print Mode - Color or Black & White
const PRINT_MODE_LABELS: Record<string, string> = {
  'color': 'কালার প্রিন্ট',
  'bw': 'সাদা-কালো প্রিন্ট',
};

// Color Print Types
const COLOR_PRINT_TYPES: Record<string, Record<string, number>> = {
  'normal': { A5: 1.20, A4: 2.20 },
  'digital': { A5: 3.70, A4: 5.20 },
};

const COLOR_PRINT_LABELS: Record<string, string> = {
  'normal': 'নরমাল প্রিন্ট',
  'digital': 'ডিজিটাল প্রিন্ট',
};

// Black & White Paper Types with prices: { A5, B5, A4 }
const BW_PAPER_TYPES: Record<string, Record<string, number>> = {
  '70gsm-white': { A5: 0.60, B5: 0.90, A4: 1.20 },
  '80gsm-white': { A5: 0.70, B5: 1.20, A4: 1.40 },
  '80gsm-cream': { A5: 0.80, B5: 1.40, A4: 1.50 },
};

const BW_PAPER_LABELS: Record<string, string> = {
  '70gsm-white': '৭০ জিএসএম সাদা',
  '80gsm-white': '৮০ জিএসএম সাদা',
  '80gsm-cream': '৮০ জিএসএম ক্রিম',
};

const SIZE_LABELS: Record<string, string> = {
  A5: 'A5 (Novel)',
  B5: 'B5 (Medium)',
  A4: 'A4 (Notes)',
};

const COVER_PRICES: Record<string, number> = {
  'hardcover': 250,
  'paperback': 100,
};

const COVER_LABELS: Record<string, string> = {
  'hardcover': 'হার্ডকভার',
  'paperback': 'পেপারব্যাক',
};

const WHATSAPP_NUMBER = '8801872802567';

const PriceCalculator = () => {
  const [bookName, setBookName] = useState('');
  const [printMode, setPrintMode] = useState('bw');
  const [colorPrintType, setColorPrintType] = useState('normal');
  const [bwPaperType, setBwPaperType] = useState('70gsm-white');
  const [size, setSize] = useState('A5');
  const [pages, setPages] = useState(100);
  const [coverType, setCoverType] = useState('paperback');
  const [copies, setCopies] = useState(1);

  // Get available sizes based on print mode
  const availableSizes = printMode === 'color' ? ['A5', 'A4'] : ['A5', 'B5', 'A4'];

  // Reset size if not available in current mode
  const effectiveSize = availableSizes.includes(size) ? size : 'A5';

  const calculation = useMemo(() => {
    let pricePerPage: number;
    
    if (printMode === 'color') {
      pricePerPage = COLOR_PRINT_TYPES[colorPrintType][effectiveSize];
    } else {
      pricePerPage = BW_PAPER_TYPES[bwPaperType][effectiveSize];
    }

    const printTotal = pages * pricePerPage;
    const coverPrice = COVER_PRICES[coverType];
    
    const perCopyTotal = printTotal + coverPrice;
    const grandTotal = perCopyTotal * copies;

    return {
      pricePerPage,
      printTotal,
      coverPrice,
      perCopyTotal,
      grandTotal,
    };
  }, [printMode, colorPrintType, bwPaperType, effectiveSize, pages, coverType, copies]);

  const getPrintTypeLabel = () => {
    if (printMode === 'color') {
      return COLOR_PRINT_LABELS[colorPrintType];
    }
    return BW_PAPER_LABELS[bwPaperType];
  };

  const handleWhatsAppSubmit = () => {
    const message = `🛒 *নতুন অর্ডার - স্বপ্ন বুকস হাউস*

📖 *বইয়ের নাম:* ${bookName || 'উল্লেখ করা হয়নি'}

📋 *অর্ডার বিবরণী:*
• প্রিন্ট মোড: ${PRINT_MODE_LABELS[printMode]}
• ${printMode === 'color' ? 'প্রিন্ট টাইপ' : 'কাগজের ধরণ'}: ${getPrintTypeLabel()}
• সাইজ: ${SIZE_LABELS[effectiveSize]}
• পৃষ্ঠা সংখ্যা: ${pages}
• কভার: ${COVER_LABELS[coverType]}
• কপি সংখ্যা: ${copies}

💰 *মূল্য বিবরণী:*
• প্রিন্ট খরচ: ৳${calculation.printTotal.toFixed(2)}
• কভার: ৳${calculation.coverPrice}
• প্রতি কপি: ৳${calculation.perCopyTotal.toFixed(2)}
• *মোট (${copies} কপি): ৳${calculation.grandTotal.toFixed(2)}*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-soft">
      <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Calculator className="w-6 h-6" />
          প্রিন্টিং খরচ ক্যালকুলেটর
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Book Name */}
        <div className="space-y-2">
          <Label>বইয়ের নাম *</Label>
          <Input
            type="text"
            placeholder="বইয়ের নাম লিখুন..."
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
          />
        </div>

        {/* Print Mode */}
        <div className="space-y-2">
          <Label>প্রিন্ট মোড</Label>
          <Select value={printMode} onValueChange={(val) => {
            setPrintMode(val);
            // Reset size if not available in current mode
            if (val === 'color' && size === 'B5') {
              setSize('A5');
            }
          }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(PRINT_MODE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Color Print Type (only for color mode) */}
        {printMode === 'color' && (
          <div className="space-y-2">
            <Label>প্রিন্ট টাইপ</Label>
            <Select value={colorPrintType} onValueChange={setColorPrintType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(COLOR_PRINT_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* B&W Paper Type (only for B&W mode) */}
        {printMode === 'bw' && (
          <div className="space-y-2">
            <Label>কাগজের ধরণ</Label>
            <Select value={bwPaperType} onValueChange={setBwPaperType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(BW_PAPER_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Size */}
        <div className="space-y-2">
          <Label>সাইজ</Label>
          <Select value={effectiveSize} onValueChange={setSize}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {availableSizes.map((s) => (
                <SelectItem key={s} value={s}>
                  {SIZE_LABELS[s]} (৳{printMode === 'color' 
                    ? COLOR_PRINT_TYPES[colorPrintType][s] 
                    : BW_PAPER_TYPES[bwPaperType][s]}/পৃষ্ঠা)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Pages */}
        <div className="space-y-2">
          <Label>পৃষ্ঠা সংখ্যা</Label>
          <Input
            type="number"
            min="1"
            value={pages}
            onChange={(e) => setPages(Math.max(1, parseInt(e.target.value) || 1))}
          />
          <p className="text-xs text-muted-foreground">
            পৃষ্ঠা প্রতি: ৳{calculation.pricePerPage.toFixed(2)}
          </p>
        </div>

        {/* Cover Type */}
        <div className="space-y-2">
          <Label>কভার</Label>
          <Select value={coverType} onValueChange={setCoverType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(COVER_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label} (৳{COVER_PRICES[value]})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Copies */}
        <div className="space-y-2">
          <Label>কপি সংখ্যা</Label>
          <Input
            type="number"
            min="1"
            value={copies}
            onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
          />
        </div>

        {/* Price Breakdown */}
        <div className="bg-muted rounded-lg p-4 space-y-2">
          <h4 className="font-semibold text-foreground mb-3">খরচের হিসাব:</h4>
          <div className="flex justify-between text-sm">
            <span>প্রিন্ট খরচ ({pages} × ৳{calculation.pricePerPage.toFixed(2)})</span>
            <span>৳{calculation.printTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>কভার ({COVER_LABELS[coverType]})</span>
            <span>৳{calculation.coverPrice}</span>
          </div>
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between text-sm font-medium">
              <span>প্রতি কপি</span>
              <span>৳{calculation.perCopyTotal.toFixed(2)}</span>
            </div>
          </div>
          {copies > 1 && (
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>× {copies} কপি</span>
            </div>
          )}
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between text-lg font-bold text-primary">
              <span>মোট</span>
              <span>৳{calculation.grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <Button 
          className="w-full bg-green-600 hover:bg-green-700" 
          size="lg" 
          onClick={handleWhatsAppSubmit}
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          হোয়াটসঅ্যাপে অর্ডার করুন
        </Button>
      </CardContent>
    </Card>
  );
};

export default PriceCalculator;
