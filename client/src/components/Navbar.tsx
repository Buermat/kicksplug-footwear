import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart, Heart, User } from "lucide-react";
import { useCart } from "@/lib/cartContext";
import { useWishlist } from "@/lib/wishlistContext";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Collection", path: "/collection" },
  { label: "Shop", path: "/shop" },
  { label: "FAQs", path: "/faqs" },
  { label: "Contact", path: "/contact" },
];

interface NavbarProps {
  variant?: "light" | "dark";
}

export const Navbar = ({ variant = "light" }: NavbarProps): JSX.Element => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { totalItems } = useCart();
  const { totalWishlist } = useWishlist();

  return (
    <>
      <header className="relative z-20 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1251px] items-center justify-between p-3 bg-white rounded-[100px]">
        <Link href="/">
          <img
            className="w-[120px] sm:w-[150px] lg:w-[171px] h-auto cursor-pointer"
            alt="KicksPlug Logo"
            src="/figmaAssets/group.png"
            data-testid="img-logo"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" role="navigation" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`font-medium text-sm xl:text-base hover:opacity-70 transition-opacity ${
                location === item.path ? "text-[#f36202]" : "text-[#1f2524]"
              }`}
              data-testid={`link-nav-${item.label.toLowerCase()}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button className="relative w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center hover:opacity-70 transition-opacity" data-testid="button-wishlist-desktop">
            <Heart className={`w-5 h-5 transition-all ${totalWishlist > 0 ? "fill-[#f36202] text-[#f36202]" : "text-[#1f2524]"}`} />
            {totalWishlist > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#f36202] text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center" data-testid="text-wishlist-count">
                {totalWishlist > 99 ? "99+" : totalWishlist}
              </span>
            )}
          </button>
          <Link href="/cart">
            <button className="relative w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center hover:opacity-70 transition-opacity" data-testid="button-cart-desktop">
              <ShoppingCart className="w-5 h-5 text-[#1f2524]" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#f36202] text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center" data-testid="text-cart-count">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </Link>
          <button className="w-[44px] h-[44px] rounded-full bg-[#ffb500] flex items-center justify-center hover:opacity-70 transition-opacity" data-testid="button-profile-desktop">
            <User className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button className="relative p-2 hover:opacity-70 transition-opacity" data-testid="button-wishlist-mobile">
            <Heart className={`w-5 h-5 transition-all ${totalWishlist > 0 ? "fill-[#f36202] text-[#f36202]" : "text-[#1f2524]"}`} />
            {totalWishlist > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#f36202] text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                {totalWishlist > 99 ? "99+" : totalWishlist}
              </span>
            )}
          </button>
          <Link href="/cart">
            <button className="relative p-2" data-testid="button-cart-mobile">
              <ShoppingCart className="w-5 h-5 text-[#1f2524]" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#f36202] text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </Link>
          <button className="p-2 hover:opacity-70 transition-opacity" data-testid="button-profile-mobile">
            <User className="w-5 h-5 text-[#1f2524]" />
          </button>
          <button
            className="p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-20 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute top-[72px] left-3 right-3 z-30 bg-white rounded-2xl shadow-xl p-6 lg:hidden" role="navigation" aria-label="Mobile navigation">
            <nav className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`font-medium text-base text-left hover:opacity-70 transition-opacity py-2 border-b border-gray-100 last:border-0 ${
                    location === item.path ? "text-[#f36202]" : "text-[#1f2524]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
};
