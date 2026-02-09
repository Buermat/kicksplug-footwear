import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cartContext";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export const Cart = (): JSX.Element => {
  const { items, updateQuantity, removeFromCart, totalItems, totalPrice } = useCart();

  return (
    <div className="bg-white w-full overflow-x-hidden">
      <div className="relative bg-[#1d4840]">
        <img
          className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
          alt="Background pattern"
          src="/figmaAssets/grid-and-lines.png"
        />
        <Navbar />
        <div className="relative z-10 mx-auto max-w-[1298px] px-4 sm:px-6 lg:px-4 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-24">
          <div className="text-center max-w-[700px] mx-auto">
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-cart-title">
              Your Cart
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              {totalItems === 0 ? "Your cart is empty" : `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart`}
            </p>
          </div>
        </div>
      </div>

      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto">
          {items.length === 0 ? (
            <div className="text-center py-16 sm:py-24">
              <ShoppingBag className="w-16 h-16 text-[#1f2524]/20 mx-auto mb-6" />
              <h2 className="font-semibold text-[#1f2524] text-xl sm:text-2xl mb-3" data-testid="text-empty-cart">Your cart is empty</h2>
              <p className="text-[#1f2524]/60 text-sm sm:text-base mb-8">Browse our shop to find something you love.</p>
              <Link href="/shop">
                <Button className="bg-[#1d4840] hover:bg-[#1d4840]/90 text-white rounded-full px-8 h-auto py-3" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="bg-[#f7f7f7] rounded-2xl p-4 sm:p-6 flex gap-4 sm:gap-6"
                    data-testid={`cart-item-${item.productId}-${item.size}`}
                  >
                    <Link href={`/product/${item.productId}`}>
                      <div className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-white rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                      </div>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link href={`/product/${item.productId}`}>
                            <h3 className="font-semibold text-[#1f2524] text-base sm:text-lg hover:text-[#f36202] transition-colors cursor-pointer" data-testid={`text-item-name-${item.productId}`}>
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-[#1f2524]/60 text-sm mt-0.5">Size: {item.size}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.productId, item.size)}
                          className="text-[#1f2524]/40 hover:text-red-500 flex-shrink-0"
                          data-testid={`button-remove-${item.productId}-${item.size}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center bg-white rounded-full">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                            className="rounded-full h-8 w-8"
                            data-testid={`button-dec-${item.productId}-${item.size}`}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center font-semibold text-sm text-[#1f2524]">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                            className="rounded-full h-8 w-8"
                            data-testid={`button-inc-${item.productId}-${item.size}`}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <span className="font-semibold text-[#1f2524] text-base sm:text-lg" data-testid={`text-item-total-${item.productId}`}>
                          ₵{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-[#f7f7f7] rounded-2xl p-6 sm:p-8 sticky top-8">
                  <h2 className="font-bold text-[#1f2524] text-lg sm:text-xl mb-6" data-testid="text-order-summary">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1f2524]/60">Subtotal ({totalItems} items)</span>
                      <span className="font-medium text-[#1f2524]" data-testid="text-subtotal">₵{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1f2524]/60">Shipping</span>
                      <span className="font-medium text-[#1d4840]">Free</span>
                    </div>
                    <div className="border-t border-[#1f2524]/10 pt-3">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#1f2524] text-base">Total</span>
                        <span className="font-bold text-[#1f2524] text-xl" data-testid="text-total">₵{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Link href="/checkout">
                    <Button className="w-full bg-[#f36202] hover:bg-[#f36202]/90 text-white rounded-full h-auto py-3.5 font-semibold text-base gap-2" data-testid="button-checkout">
                      Proceed to Checkout
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/shop">
                    <Button variant="outline" className="w-full mt-3 rounded-full h-auto py-3 border-2 border-[#1f252417] font-semibold text-sm text-[#1f2524]" data-testid="button-continue-shopping-2">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};
