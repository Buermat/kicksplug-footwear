import { ArrowRightIcon, HeartIcon, StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    id: 1,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/11-image-1.png",
  },
  {
    id: 2,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/image-14-1.png",
  },
  {
    id: 3,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/13-image-1.png",
  },
  {
    id: 4,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/12-image-1.png",
  },
  {
    id: 5,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/711fb8d8-3154-4376-a068-0d5439bd6b64-1-1.png",
  },
  {
    id: 6,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/d3b7bb92-fc2d-4c62-afc9-2d6c19fc711e-1-1.png",
  },
  {
    id: 7,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/1-hero-image-1.png",
  },
  {
    id: 8,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/4-image-1-1.png",
  },
  {
    id: 9,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: 4.5,
    reviews: 125,
    image: "/figmaAssets/3-image-1.png",
  },
];

export const PopularProductsSection = (): JSX.Element => {
  return (
    <section className="w-full py-12 px-4">
      <div className="max-w-[1270px] mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-5xl">
            Our Latest Products
          </h2>

          <Button
            variant="outline"
            className="h-auto gap-2 px-8 py-4 rounded-full border-2 border-[#1f252417] hover:bg-transparent"
          >
            <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-base">
              Explore More
            </span>
            <ArrowRightIcon className="w-6 h-6" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-[#f7f7f7] border-0 rounded-3xl overflow-hidden"
            >
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-start justify-between mb-10">
                  <div className="flex flex-col">
                    <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-2xl">
                      {product.name}
                    </h3>
                    <p className="[font-family:'Poppins',Helvetica] font-medium text-[#00000099] text-base">
                      {product.color}
                    </p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-14 h-14 hover:bg-transparent"
                  >
                    <HeartIcon className="w-6 h-6" />
                  </Button>
                </div>

                <div className="flex-1 flex items-center justify-center mb-10">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full max-w-[357px] h-[194px] object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-5">
                  <div className="flex items-center gap-3">
                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-2xl">
                      {product.price}
                    </span>

                    <div className="flex items-center gap-1">
                      <StarIcon className="w-[25.42px] h-[24.23px] fill-current text-yellow-400" />
                      <span className="[font-family:'Poppins',Helvetica] font-medium text-base">
                        <span className="text-black">{product.rating} </span>
                        <span className="text-[#00000099]">
                          ({product.reviews})
                        </span>
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="h-auto gap-2 px-5 py-3 rounded-full border-2 border-[#1f252417] hover:bg-transparent"
                  >
                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-base whitespace-nowrap">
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
