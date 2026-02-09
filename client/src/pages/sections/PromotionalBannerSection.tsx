import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const PromotionalBannerSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[url(/figmaAssets/rectangle-13.svg)] bg-cover bg-center overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 px-4 sm:px-8 py-10 sm:py-12 lg:py-16 max-w-[1400px] mx-auto">
        <div className="flex-shrink-0 w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[537px]">
          <img
            className="w-full h-auto object-cover"
            alt="Elegance craft Ascent Shoes"
            src="/figmaAssets/image-21-1.png"
          />
        </div>

        <div className="flex-1 flex flex-col items-center lg:items-start justify-center relative max-w-[596px] text-center lg:text-left">
          <div className="relative mb-8 sm:mb-12">
            <h2 className="font-medium text-3xl sm:text-[40px] lg:text-[64px] leading-tight lg:leading-[78px]">
              <span className="text-white">Elegance craft Ascent </span>
              <span className="text-[#f36202]">Shoes</span>
            </h2>

            <div className="hidden sm:flex absolute -top-4 -right-8 lg:-right-16 w-[150px] h-[155px] flex-col gap-[32px] rotate-[0.27deg]">
              <img
                className="ml-auto w-[54px] h-[34px] rotate-[-0.27deg]"
                alt="Decorative element"
                src="/figmaAssets/group-7.png"
              />

              <div className="inline-flex w-[138px] h-[60px] items-center justify-center gap-2.5 px-7 py-3 bg-white rounded-xl rotate-[-28.54deg] shadow-lg">
                <span className="font-semibold text-[#1d4840] text-xl sm:text-2xl">
                  ₵99.99
                </span>
              </div>
            </div>
          </div>

          <Button className="flex items-center justify-center gap-3 px-8 py-4 h-auto bg-[#f36202] hover:bg-[#d45502] text-white rounded-[100px] font-semibold text-base">
            Explore More
            <ArrowRightIcon className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};
