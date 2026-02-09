import { ArrowRightIcon, HeartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    id: 1,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "\u20B5510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/d3b7bb92-fc2d-4c62-afc9-2d6c19fc711e-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
  {
    id: 2,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "\u20B5510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/4-image-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
  {
    id: 3,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "\u20B5510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/711fb8d8-3154-4376-a068-0d5439bd6b64-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
];

export const BestShoesCollectionSection = (): JSX.Element => {
  return (
    <section className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1270px] mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-12">
          <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Our Popular Products
          </h2>

          <Button
            variant="outline"
            className="h-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent flex-shrink-0"
          >
            <span className="font-semibold text-[#1f2524] text-sm sm:text-base">
              Explore More
            </span>
            <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-[#f7f7f7] rounded-3xl border-0 overflow-hidden"
            >
              <CardContent className="p-4 sm:p-6 flex flex-col h-[380px] sm:h-[420px]">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="flex flex-col">
                    <h3 className="font-semibold text-black text-lg sm:text-2xl">
                      {product.name}
                    </h3>
                    <p className="font-medium text-black/60 text-sm sm:text-base">
                      {product.color}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full hover:bg-white/50"
                  >
                    <HeartIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </Button>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <img
                    className="max-w-full max-h-[160px] sm:max-h-[194px] object-contain"
                    alt={product.imageAlt}
                    src={product.image}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4 sm:mt-6">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#1f2524] text-xl sm:text-2xl">
                      {product.price}
                    </span>
                    <div className="flex items-center gap-1">
                      <img
                        className="w-5 h-5 sm:w-[25px] sm:h-[24px]"
                        alt="Star rating"
                        src="/figmaAssets/star-1.svg"
                      />
                      <span className="font-medium text-sm sm:text-base">
                        <span className="text-black">{product.rating} </span>
                        <span className="text-black/60">{product.reviews}</span>
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="h-auto px-5 py-2.5 sm:py-3 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent w-full sm:w-auto"
                  >
                    <span className="font-semibold text-[#1f2524] text-sm sm:text-base">
                      Add to Cart
                    </span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
