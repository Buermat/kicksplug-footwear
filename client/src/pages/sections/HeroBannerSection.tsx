import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Home", width: "w-12" },
  { label: "About", width: "w-[49px]" },
  { label: "Collection", width: "w-[82px]" },
  { label: "Shop", width: "w-[42px]" },
  { label: "FAQs", width: "w-[41px]" },
  { label: "Contact", width: "w-[67px]" },
];

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[777px] bg-[#1d4840]">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="Grid and lines"
        src="/figmaAssets/grid-and-lines.png"
      />

      <header className="absolute top-[13px] left-1/2 -translate-x-1/2 flex w-full max-w-[1251px] items-center gap-[166px] p-3 bg-white rounded-[100px]">
        <img
          className="relative w-[171px] h-11"
          alt="Group"
          src="/figmaAssets/group.png"
        />

        <nav className="flex items-center gap-8 relative">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className={`${item.width} relative [font-family:'Poppins',Helvetica] font-medium text-[#1f2524] text-base tracking-[0] leading-[normal] hover:opacity-70 transition-opacity`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <img
          className="relative flex-[0_0_auto]"
          alt="Frame"
          src="/figmaAssets/frame-6.svg"
        />
      </header>

      <div className="absolute top-[191px] left-1/2 -translate-x-1/2 w-full max-w-[1298px] h-[485px]">
        <div className="absolute top-[70px] left-0 w-[656px] flex flex-col gap-[37.2px]">
          <div className="flex flex-col gap-[9px]">
            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-6xl tracking-[0] leading-[76px]">
              Walk with style, step with confidence
            </h1>

            <p className="ml-[2.0px] [font-family:'Poppins',Helvetica] font-medium text-[#ffffffcc] text-base tracking-[0] leading-7">
              Discover the perfect blend of comfort, style and quality. Our
              exclusive collections are designed to elevate your look and
              support every step
            </p>
          </div>

          <div className="ml-[4.1px] flex gap-[30px]">
            <Button className="h-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-[#ffb500] hover:bg-[#ffb500]/90 rounded-[100px] [font-family:'Poppins',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
              Shop Now
            </Button>

            <Button
              variant="outline"
              className="h-auto gap-2.5 px-8 py-4 border-[#fffdf8] flex items-center justify-center rounded-[100px] border-2 border-solid bg-transparent hover:bg-white/10 [font-family:'Poppins',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]"
            >
              Browse Shoes
            </Button>
          </div>
        </div>

        <div className="absolute left-[591px] top-0 w-[707px] h-[485px]">
          <img
            className="absolute top-0 left-0 w-[707px] h-[471px] object-cover"
            alt="Element hero image"
            src="/figmaAssets/1-hero-image.png"
          />

          <div className="absolute top-[463px] left-[69px] w-[613px] h-[22px] rounded-[306.52px/11.07px] blur-[19.92px] bg-[linear-gradient(71deg,rgba(21,21,21,1)_0%,rgba(21,21,21,0)_100%)]" />
        </div>
      </div>
    </section>
  );
};
