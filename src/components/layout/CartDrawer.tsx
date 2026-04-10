import { X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const CartDrawer = () => {
  const { items, totalPrice, removeItem, updateQuantity, isCartOpen, setIsCartOpen, clearCart } = useCart();

  const handleWhatsAppOrder = () => {
    const orderDetails = items
      .map(item => `• ${item.name} x${item.quantity} = ৳${item.price * item.quantity}${item.details ? ` (${item.details})` : ''}`)
      .join('\n');
    
    const message = encodeURIComponent(
      `🛒 *স্বপ্ন বুকস হাউস - নতুন অর্ডার*\n\n${orderDetails}\n\n💰 *মোট: ৳${totalPrice}*\n\n📍 ডেলিভারি চার্জ আলাদা (ঢাকায় ৬০ টাকা, বাইরে ১২০ টাকা)`
    );
    
    window.open(`https://wa.me/8801872802567?text=${message}`, '_blank');
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">আপনার কার্ট</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-lg mb-2">কার্ট খালি</p>
              <p className="text-sm">বই বা কাস্টম প্রিন্ট যোগ করুন</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-muted/50 rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{item.name}</h4>
                      {item.details && (
                        <p className="text-xs text-muted-foreground mt-1">{item.details}</p>
                      )}
                      <p className="text-sm text-accent font-semibold mt-1">
                        ৳{item.price}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <span className="font-semibold text-foreground">
                      ৳{item.price * item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>মোট:</span>
                <span className="text-primary">৳{totalPrice}</span>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                * ডেলিভারি চার্জ আলাদা (ঢাকায় ৬০ টাকা, বাইরে ১২০ টাকা)
              </p>
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                size="lg"
                onClick={handleWhatsAppOrder}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp এ অর্ডার করুন
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={clearCart}
              >
                কার্ট খালি করুন
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
