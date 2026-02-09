import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navigationItems = ["Home", "About", "Collection", "Shop", "FAQs", "Contact"];

export const HeroBannerSection = (): JSX.Element => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative w-full min-h-[500px] md:min-h-[600px] lg:min-h-[777px] bg-[#1d4840] overflow-hidden">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="Grid and lines"
        src="/figmaAssets/grid-and-lines.png"
      />

      <header className="relative z-20 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1251px] items-center justify-between p-3 bg-white rounded-[100px]">
        <img
          className="w-[120px] sm:w-[150px] lg:w-[171px] h-auto"
          alt="KicksPlug Logo"
          src="/figmaAssets/group.png"
        />

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" role="navigation" aria-label="Main navigation">
          {navigationItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="font-medium text-[#1f2524] text-sm xl:text-base hover:opacity-70 transition-opacity"
            >
              {item}
            </a>
          ))}
        </nav>

        <img
          className="hidden lg:block flex-shrink-0"
          alt="Cart and icons"
          src="/figmaAssets/frame-6.svg"
        />

        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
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
              {navigationItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="font-medium text-[#1f2524] text-base text-left hover:opacity-70 transition-opacity py-2 border-b border-gray-100 last:border-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
              <img alt="Cart and icons" src="/figmaAssets/frame-6.svg" />
            </div>
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1298px] px-4 sm:px-6 lg:px-4 pt-12 sm:pt-16 lg:pt-[100px] pb-12 lg:pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          <div className="flex flex-col gap-6 sm:gap-8 lg:gap-[37px] max-w-[656px] text-center lg:text-left">
            <div className="flex flex-col gap-3">
              <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight lg:leading-[76px]">
                Walk with style, step with confidence
              </h1>
              <p className="font-medium text-white/80 text-sm sm:text-base leading-7 max-w-[500px] mx-auto lg:mx-0">
                Discover the perfect blend of comfort, style and quality. Our
                exclusive collections are designed to elevate your look and
                support every step
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-[30px] justify-center lg:justify-start">
              <Button className="h-auto px-8 py-4 bg-[#ffb500] hover:bg-[#ffb500]/90 rounded-[100px] font-semibold text-white text-base">
                Shop Now
              </Button>
              <Button
                variant="outline"
                className="h-auto px-8 py-4 border-[#fffdf8] border-2 bg-transparent hover:bg-white/10 rounded-[100px] font-semibold text-white text-base"
              >
                Browse Shoes
              </Button>
            </div>
          </div>

          <div className="relative w-full max-w-[500px] lg:max-w-[707px] lg:ml-auto">
            <img
              className="w-full h-auto object-cover"
              alt="Hero shoe image"
              src="/figmaAssets/1-hero-image.png"
            />
            <div className="absolute bottom-0 left-[10%] w-[80%] h-[22px] rounded-[306px/11px] blur-[20px] bg-[linear-gradient(71deg,rgba(21,21,21,1)_0%,rgba(21,21,21,0)_100%)]" />
          </div>
        </div>
      </div>
    </section>
  );
};
