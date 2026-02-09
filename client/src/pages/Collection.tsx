import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";

const collections = [
  {
    id: 1,
    title: "Street Style Collection",
    description: "Urban-inspired designs for the modern trendsetter. Bold, comfortable, and made to stand out.",
    image: "/figmaAssets/5-image-1.png",
    count: "24 Styles",
  },
  {
    id: 2,
    title: "Athletic Performance",
    description: "Engineered for speed and endurance. Lightweight materials with maximum support.",
    image: "/figmaAssets/10-image-1.png",
    count: "18 Styles",
  },
  {
    id: 3,
    title: "Everyday Comfort",
    description: "All-day wear with premium cushioning. Style that goes from morning to night effortlessly.",
    image: "/figmaAssets/9-image-1.png",
    count: "32 Styles",
  },
  {
    id: 4,
    title: "Limited Edition",
    description: "Exclusive drops with unique colorways. Get them before they're gone - limited stock available.",
    image: "/figmaAssets/image-21-1.png",
    count: "8 Styles",
  },
];

const featuredImages = [
  { src: "/figmaAssets/mask-group.png", alt: "Featured shoe 1" },
  { src: "/figmaAssets/mask-group-1.png", alt: "Featured shoe 2" },
  { src: "/figmaAssets/mask-group-2.png", alt: "Featured shoe 3" },
];

export const Collection = (): JSX.Element => {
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
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-collection-title">
              Our Collections
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              Explore our carefully curated collections, each designed to match your unique style and lifestyle needs.
            </p>
          </div>
        </div>
      </div>

      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <div className="relative rounded-3xl overflow-hidden mb-12 sm:mb-16 h-[200px] sm:h-[260px]">
            <div className="flex h-full">
              {featuredImages.map((img, index) => (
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
              <div className="text-center">
                <span className="font-semibold text-white text-2xl sm:text-[40px] lg:text-5xl text-center leading-tight block mb-4">
                  New Season Arrivals
                </span>
                <p className="font-medium text-white/80 text-sm sm:text-base max-w-[500px] mx-auto px-4">
                  Check out our latest drops - fresh styles for the new season
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {collections.map((collection) => (
              <Card
                key={collection.id}
                className="bg-[#f7f7f7] border-0 rounded-3xl overflow-hidden"
                data-testid={`card-collection-${collection.id}`}
              >
                <CardContent className="p-0">
                  <div className="h-[200px] sm:h-[280px] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-8">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-semibold text-[#1f2524] text-xl sm:text-2xl" data-testid={`text-collection-name-${collection.id}`}>
                        {collection.title}
                      </h3>
                      <span className="font-medium text-[#f36202] text-sm whitespace-nowrap mt-1">
                        {collection.count}
                      </span>
                    </div>
                    <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7 mb-5">
                      {collection.description}
                    </p>
                    <Button
                      variant="outline"
                      className="h-auto gap-2 px-6 py-3 rounded-[100px] border-2 border-[#1f252417] hover:bg-transparent"
                      data-testid={`button-explore-${collection.id}`}
                    >
                      <span className="font-semibold text-[#1f2524] text-sm sm:text-base">
                        Explore
                      </span>
                      <ArrowRightIcon className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
