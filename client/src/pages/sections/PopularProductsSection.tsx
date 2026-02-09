import { ArrowRightIcon, HeartIcon, StarIcon, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allProducts } from "@/lib/products";
import { useCart } from "@/lib/cartContext";
import { useToast } from "@/hooks/use-toast";

const products = allProducts.slice(0, 9);

export const PopularProductsSection = (): JSX.Element => {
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
            Our Latest Products
          </h2>

          <Link href="/shop">
            <Button
              variant="outline"
              className="h-auto gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 border-[#1f252417] hover:bg-transparent flex-shrink-0"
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
              className="bg-[#f7f7f7] border-0 rounded-3xl overflow-hidden"
            >
              <CardContent className="p-4 sm:p-6 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6 sm:mb-10">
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
                    className="w-12 h-12 sm:w-14 sm:h-14 hover:bg-transparent"
                  >
                    <HeartIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </Button>
                </div>

                <Link href={`/product/${product.id}`}>
                  <div className="flex-1 flex items-center justify-center mb-6 sm:mb-10 cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full max-w-[357px] h-[160px] sm:h-[194px] object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-semibold text-[#1f2524] text-xl sm:text-2xl">
                      {product.priceDisplay}
                    </span>

                    <div className="flex items-center gap-1">
                      <StarIcon className="w-5 h-5 sm:w-[25px] sm:h-[24px] fill-current text-yellow-400" />
                      <span className="font-medium text-sm sm:text-base">
                        <span className="text-black">{product.rating} </span>
                        <span className="text-black/60">({product.reviews})</span>
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="h-auto gap-2 px-5 py-2.5 sm:py-3 rounded-full border-2 border-[#1f252417] hover:bg-transparent w-full sm:w-auto"
                    onClick={() => handleQuickAdd(product.id)}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span className="font-semibold text-[#1f2524] text-sm sm:text-base whitespace-nowrap">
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
