import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BestShoesCollectionSection } from "./sections/BestShoesCollectionSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { LatestProductsSection } from "./sections/LatestProductsSection";
import { PopularProductsSection } from "./sections/PopularProductsSection";
import { PromotionalBannerSection } from "./sections/PromotionalBannerSection";

const collectionImages = [
  {
    src: "/figmaAssets/5-image-1.png",
    alt: "Element image",
    containerClass:
      "w-full lg:w-[400px] h-[480px] flex items-center justify-center bg-[#f7f7f7] rounded-3xl overflow-hidden",
    imageClass: "h-[606px] ml-[-97px] w-[429px] object-cover",
  },
  {
    type: "signup",
    containerClass: "w-full lg:w-[400px] h-[481px] flex flex-col gap-[23px]",
  },
  {
    src: "/figmaAssets/10-image-1.png",
    alt: "Element image",
    containerClass:
      "w-full lg:w-[398px] h-[480px] relative rounded-3xl overflow-hidden",
    imageClass:
      "absolute top-[calc(50.00%_-_240px)] left-[calc(50.00%_-_199px)] w-[398px] h-[480px] object-cover",
  },
];

const signupImages = [
  {
    src: "/figmaAssets/mask-group.png",
    alt: "Mask group",
    className: "absolute top-0 left-0 w-[133px] h-[229px]",
  },
  {
    src: "/figmaAssets/mask-group-1.png",
    alt: "Mask group",
    className: "left-[133px] absolute top-0 w-[133px] h-[229px]",
  },
  {
    src: "/figmaAssets/mask-group-2.png",
    alt: "Mask group",
    className: "left-[266px] absolute top-0 w-[133px] h-[229px]",
  },
];

export const WebsiteDesign = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-w-[1440px] relative">
      <HeroBannerSection />

      <section className="w-full relative py-12">
        <div className="max-w-[1247px] mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-5xl tracking-[0] leading-[normal]">
              Best Shoes Collection
            </h2>

            <Button
              variant="outline"
              className="flex items-center justify-center gap-2 px-8 py-4 h-auto rounded-[100px] border-2 border-[#1f252417] hover:bg-transparent"
            >
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-base tracking-[0] leading-[normal]">
                Explore More
              </span>
              <ArrowRightIcon className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-[25px]">
            {collectionImages.map((item, index) => {
              if (item.type === "signup") {
                return (
                  <div key={index} className={item.containerClass}>
                    <Card className="h-[229px] relative rounded-3xl overflow-hidden border-0">
                      <CardContent className="p-0 h-full relative">
                        {signupImages.map((img, imgIndex) => (
                          <img
                            key={imgIndex}
                            className={img.className}
                            alt={img.alt}
                            src={img.src}
                          />
                        ))}

                        <div className="left-[calc(50.00%_-_69px)] w-[3px] h-[229px] bg-white absolute top-0" />
                        <div className="left-[calc(50.00%_+_63px)] w-[3px] h-[229px] bg-white absolute top-0" />
                        <div className="left-[calc(50.00%_-_200px)] w-[399px] h-[229px] bg-[#1f25244c] absolute top-0" />

                        <div className="absolute top-[calc(50.00%_-_60px)] left-[calc(50.00%_-_145px)] w-[291px] [font-family:'Poppins',Helvetica] font-semibold text-white text-[40px] text-center tracking-[0] leading-[52px]">
                          SIGN UP &amp; GET 30% OFF
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="w-full h-[229px] flex items-center justify-center bg-[#f7f7f7] rounded-3xl border-0">
                      <CardContent className="p-0">
                        <img
                          className="mt-px h-[194px] ml-px w-[321px] object-cover"
                          alt="Element image"
                          src="/figmaAssets/9-image-1.png"
                        />
                      </CardContent>
                    </Card>
                  </div>
                );
              }

              return (
                <Card key={index} className={item.containerClass + " border-0"}>
                  <CardContent className="p-0 h-full relative flex items-center justify-center">
                    {item.containerClass.includes("relative") && (
                      <div className="absolute left-0 top-0 w-full h-full bg-[#f7f7f7] rounded-3xl" />
                    )}
                    <img
                      className={item.imageClass}
                      alt={item.alt}
                      src={item.src}
                    />
                  </CardContent>
                </Card>
              );
            })}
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
