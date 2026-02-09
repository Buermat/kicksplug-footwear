import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cartContext";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Checkout = (): JSX.Element => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    region: "",
    zip: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.address || !form.city) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="bg-white w-full overflow-x-hidden">
        <div className="relative bg-[#1d4840]">
          <Navbar />
        </div>
        <div className="flex flex-col items-center justify-center py-32 px-4">
          <h1 className="text-2xl font-bold text-[#1f2524] mb-4" data-testid="text-empty-checkout">Your cart is empty</h1>
          <Link href="/shop">
            <Button className="bg-[#1d4840] hover:bg-[#1d4840]/90 text-white rounded-full px-8" data-testid="button-shop-empty">
              Go to Shop
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="bg-white w-full overflow-x-hidden">
        <div className="relative bg-[#1d4840]">
          <Navbar />
        </div>
        <div className="flex flex-col items-center justify-center py-20 sm:py-32 px-4">
          <div className="bg-[#1d4840] w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-bold text-[#1f2524] text-2xl sm:text-3xl mb-3 text-center" data-testid="text-order-success">Order Placed Successfully!</h1>
          <p className="text-[#1f2524]/60 text-sm sm:text-base text-center max-w-md mb-8">
            Thank you for your purchase. You'll receive a confirmation email with your order details shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/">
              <Button className="bg-[#1d4840] hover:bg-[#1d4840]/90 text-white rounded-full px-8 h-auto py-3" data-testid="button-go-home">
                Back to Home
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="rounded-full px-8 h-auto py-3 border-2 border-[#1f252417] text-[#1f2524]" data-testid="button-continue-shopping-success">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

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
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-checkout-title">
              Checkout
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              Complete your order by filling in your details below.
            </p>
          </div>
        </div>
      </div>

      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto">
          <Link href="/cart">
            <button className="flex items-center gap-2 text-[#1f2524]/60 hover:text-[#1f2524] transition-colors mb-6 sm:mb-8" data-testid="button-back-cart">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm sm:text-base">Back to Cart</span>
            </button>
          </Link>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="font-bold text-[#1f2524] text-lg sm:text-xl mb-4" data-testid="text-shipping-title">Shipping Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                        data-testid="input-last-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-bold text-[#1f2524] text-lg sm:text-xl mb-4" data-testid="text-address-title">Delivery Address</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Street Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                        data-testid="input-address"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={form.city}
                          onChange={handleChange}
                          className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                          data-testid="input-city"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Region</label>
                        <input
                          type="text"
                          name="region"
                          value={form.region}
                          onChange={handleChange}
                          className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                          data-testid="input-region"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1f2524]/70 mb-1.5">Postal Code</label>
                        <input
                          type="text"
                          name="zip"
                          value={form.zip}
                          onChange={handleChange}
                          className="w-full bg-[#f7f7f7] border-0 rounded-xl px-4 py-3 text-[#1f2524] text-sm focus:outline-none focus:ring-2 focus:ring-[#1d4840]"
                          data-testid="input-zip"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-[#f7f7f7] rounded-2xl p-6 sm:p-8 sticky top-8">
                  <h2 className="font-bold text-[#1f2524] text-lg sm:text-xl mb-4" data-testid="text-summary-title">Order Summary</h2>
                  <div className="space-y-3 mb-4 max-h-[240px] overflow-y-auto">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.size}`} className="flex gap-3 items-center">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-10 h-10 object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1f2524] truncate">{item.name}</p>
                          <p className="text-xs text-[#1f2524]/60">Size {item.size} x{item.quantity}</p>
                        </div>
                        <span className="text-sm font-semibold text-[#1f2524] flex-shrink-0">₵{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-[#1f2524]/10 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1f2524]/60">Subtotal</span>
                      <span className="font-medium text-[#1f2524]">₵{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1f2524]/60">Shipping</span>
                      <span className="font-medium text-[#1d4840]">Free</span>
                    </div>
                    <div className="border-t border-[#1f2524]/10 pt-2">
                      <div className="flex justify-between">
                        <span className="font-bold text-[#1f2524]">Total</span>
                        <span className="font-bold text-[#1f2524] text-xl" data-testid="text-checkout-total">₵{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full mt-6 bg-[#f36202] hover:bg-[#f36202]/90 text-white rounded-full h-auto py-3.5 font-semibold text-base"
                    data-testid="button-place-order"
                  >
                    Place Order
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};
