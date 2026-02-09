import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const PromotionalBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[url(/figmaAssets/rectangle-13.svg)] bg-cover bg-center">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 px-8 py-12 lg:py-16">
        <div className="flex-shrink-0">
          <img
            className="w-full max-w-[537px] h-auto object-cover"
            alt="Elegance craft Ascent Shoes"
            src="/figmaAssets/image-21-1.png"
          />
        </div>

        <div className="flex-1 flex flex-col items-start justify-center relative max-w-[596px]">
          <div className="relative mb-12">
            <h2 className="[font-family:'Poppins',Helvetica] font-medium text-[40px] lg:text-[64px] leading-tight lg:leading-[78px] tracking-[0]">
              <span className="text-white">Elegance craft Ascent </span>
              <span className="text-[#f36202]">Shoes</span>
            </h2>

            <div className="absolute -top-4 -right-8 lg:-right-16 w-[150px] h-[155px] flex flex-col gap-[32.1px] rotate-[0.27deg]">
              <img
                className="ml-auto w-[53.63px] h-[34.32px] rotate-[-0.27deg]"
                alt="Decorative element"
                src="/figmaAssets/group-7.png"
              />

              <div className="inline-flex w-[138px] h-[60px] items-center justify-center gap-2.5 px-7 py-3 bg-white rounded-xl rotate-[-28.54deg] shadow-lg">
                <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1d4840] text-2xl tracking-[0] leading-[normal]">
                  ₵99.99
                </span>
              </div>
            </div>
          </div>

          <Button className="flex items-center justify-center gap-3 px-8 py-4 h-auto bg-[#f36202] hover:bg-[#d45502] text-white rounded-[100px] [font-family:'Poppins',Helvetica] font-semibold text-base">
            Explore More
            <ArrowRightIcon className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};
