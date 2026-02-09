import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BestShoesCollectionSection } from "./sections/BestShoesCollectionSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { LatestProductsSection } from "./sections/LatestProductsSection";
import { PopularProductsSection } from "./sections/PopularProductsSection";
import { PromotionalBannerSection } from "./sections/PromotionalBannerSection";

const signupImages = [
  { src: "/figmaAssets/mask-group.png", alt: "Mask group" },
  { src: "/figmaAssets/mask-group-1.png", alt: "Mask group" },
  { src: "/figmaAssets/mask-group-2.png", alt: "Mask group" },
];

export const WebsiteDesign = (): JSX.Element => {
  return (
    <div className="bg-white w-full overflow-x-hidden">
      <HeroBannerSection />

      <section className="w-full relative py-8 sm:py-12">
        <div className="max-w-[1270px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
            <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Best Shoes Collection
            </h2>

            <Button
              variant="outline"
              className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 h-auto rounded-[100px] border-2 border-[#1f252417] hover:bg-transparent flex-shrink-0"
            >
              <span className="font-semibold text-[#1f2524] text-sm sm:text-base">
                Explore More
              </span>
              <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <Card className="bg-[#f7f7f7] rounded-3xl overflow-hidden border-0">
              <CardContent className="p-0 aspect-[4/5] sm:aspect-auto sm:min-h-[350px] lg:min-h-[480px] flex items-center justify-center">
                <img
                  className="w-full h-full object-cover"
                  alt="Shoe collection"
                  src="/figmaAssets/5-image-1.png"
                />
              </CardContent>
            </Card>

            <div className="flex flex-col gap-5">
              <Card className="relative rounded-3xl overflow-hidden border-0 h-[200px] sm:h-[229px]">
                <CardContent className="p-0 h-full relative">
                  <div className="flex h-full">
                    {signupImages.map((img, index) => (
                      <img
                        key={index}
                        className="flex-1 h-full object-cover"
                        alt={img.alt}
                        src={img.src}
                      />
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-[#1f25244c]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-semibold text-white text-2xl sm:text-[40px] text-center leading-tight sm:leading-[52px] px-4">
                      SIGN UP & GET 30% OFF
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#f7f7f7] rounded-3xl border-0 h-[200px] sm:h-[229px]">
                <CardContent className="p-0 h-full flex items-center justify-center">
                  <img
                    className="max-h-[180px] sm:max-h-[194px] w-auto object-cover"
                    alt="Shoe collection"
                    src="/figmaAssets/9-image-1.png"
                  />
                </CardContent>
              </Card>
            </div>

            <Card className="bg-[#f7f7f7] rounded-3xl overflow-hidden border-0 md:col-span-2 lg:col-span-1">
              <CardContent className="p-0 aspect-[4/5] sm:aspect-auto sm:min-h-[350px] lg:min-h-[480px] flex items-center justify-center">
                <img
                  className="w-full h-full object-cover"
                  alt="Shoe collection"
                  src="/figmaAssets/10-image-1.png"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <BestShoesCollectionSection />
      <PopularProductsSection />
      <PromotionalBannerSection />
      <LatestProductsSection />
    </div>
  );
};
