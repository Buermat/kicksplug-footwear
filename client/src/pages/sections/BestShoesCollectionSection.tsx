import { ArrowRightIcon, HeartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    id: 1,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/d3b7bb92-fc2d-4c62-afc9-2d6c19fc711e-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
  {
    id: 2,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/4-image-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
  {
    id: 3,
    name: "Nike 03 Air Force",
    color: "01 COLOR",
    price: "₵510.00",
    rating: "4.5",
    reviews: "(125)",
    image: "/figmaAssets/711fb8d8-3154-4376-a068-0d5439bd6b64-1-1.png",
    imageAlt: "Nike 03 Air Force shoe",
  },
];

export const BestShoesCollectionSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col gap-12 py-12">
      <header className="flex items-center justify-between">
        <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-5xl tracking-[0] leading-[normal]">
          Our Popular Products
        </h2>

        <Button
          variant="outline"
          className="h-auto flex items-center justify-center gap-2 px-8 py-4 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent"
        >
          <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-base tracking-[0] leading-[normal]">
            Explore More
          </span>
          <ArrowRightIcon className="w-6 h-6" />
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <Card
            key={product.id}
            className="bg-[#f7f7f7] rounded-3xl border-0 overflow-hidden"
          >
            <CardContent className="p-6 flex flex-col h-[420px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col">
                  <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-2xl tracking-[0] leading-[normal]">
                    {product.name}
                  </h3>
                  <p className="[font-family:'Poppins',Helvetica] font-medium text-[#00000099] text-base tracking-[0] leading-[normal]">
                    {product.color}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-14 h-14 rounded-full hover:bg-white/50"
                >
                  <HeartIcon className="w-6 h-6" />
                </Button>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <img
                  className="max-w-full max-h-[194px] object-contain"
                  alt={product.imageAlt}
                  src={product.image}
                />
              </div>

              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center gap-3">
                  <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-2xl tracking-[0] leading-[normal]">
                    {product.price}
                  </span>
                  <div className="flex items-center gap-1">
                    <img
                      className="w-[25.42px] h-[24.23px]"
                      alt="Star rating"
                      src="/figmaAssets/star-1.svg"
                    />
                    <span className="[font-family:'Poppins',Helvetica] font-medium text-base tracking-[0] leading-[normal]">
                      <span className="text-black">{product.rating} </span>
                      <span className="text-[#00000099]">
                        {product.reviews}
                      </span>
                    </span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="h-auto px-5 py-3 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent"
                >
                  <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1f2524] text-base tracking-[0] leading-[normal]">
                    Add to Cart
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
