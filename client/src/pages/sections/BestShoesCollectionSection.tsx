import { ArrowRightIcon, HeartIcon, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allProducts } from "@/lib/products";
import { useCart } from "@/lib/cartContext";
import { useToast } from "@/hooks/use-toast";

const products = allProducts.slice(0, 3);

export const BestShoesCollectionSection = (): JSX.Element => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleQuickAdd = (productId: number) => {
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      priceDisplay: product.priceDisplay,
      image: product.image,
      size: product.sizes[Math.floor(product.sizes.length / 2)],
    });
    toast({ title: "Added to cart!", description: `${product.name} added.` });
  };

  return (
    <section className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1270px] mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-12">
          <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Our Popular Products
          </h2>

          <Link href="/shop">
            <Button
              variant="outline"
              className="h-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent flex-shrink-0"
            >
              <span className="font-semibold text-[#1f2524] text-sm sm:text-base">
                Explore More
              </span>
              <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
          </Link>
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

                <Link href={`/product/${product.id}`}>
                  <div className="flex-1 flex items-center justify-center cursor-pointer">
                    <img
                      className="max-w-full max-h-[160px] sm:max-h-[194px] object-contain hover:scale-105 transition-transform"
                      alt={product.name}
                      src={product.image}
                    />
                  </div>
                </Link>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4 sm:mt-6">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#1f2524] text-xl sm:text-2xl">
                      {product.priceDisplay}
                    </span>
                    <div className="flex items-center gap-1">
                      <img
                        className="w-5 h-5 sm:w-[25px] sm:h-[24px]"
                        alt="Star rating"
                        src="/figmaAssets/star-1.svg"
                      />
                      <span className="font-medium text-sm sm:text-base">
                        <span className="text-black">{product.rating} </span>
                        <span className="text-black/60">({product.reviews})</span>
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="h-auto gap-2 px-5 py-2.5 sm:py-3 rounded-[100px] border-2 border-[#1f252417] bg-transparent hover:bg-transparent w-full sm:w-auto"
                    onClick={() => handleQuickAdd(product.id)}
                  >
                    <ShoppingCart className="w-4 h-4" />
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
