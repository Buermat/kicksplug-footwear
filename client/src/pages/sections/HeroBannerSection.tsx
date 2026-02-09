import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[600px] lg:min-h-[777px] bg-[#1d4840] overflow-hidden">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="Grid and lines"
        src="/figmaAssets/grid-and-lines.png"
      />

      <Navbar />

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
