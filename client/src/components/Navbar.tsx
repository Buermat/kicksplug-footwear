import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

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

  const isLight = variant === "light";

  return (
    <>
      <header className={`relative z-20 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1251px] items-center justify-between p-3 ${isLight ? "bg-white" : "bg-white"} rounded-[100px]`}>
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

        <img
          className="hidden lg:block flex-shrink-0"
          alt="Cart and icons"
          src="/figmaAssets/frame-6.svg"
          data-testid="img-cart-icons"
        />

        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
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
            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
              <img alt="Cart and icons" src="/figmaAssets/frame-6.svg" />
            </div>
          </div>
        </>
      )}
    </>
  );
};
