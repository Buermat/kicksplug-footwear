import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeartIcon, StarIcon, SlidersHorizontal, ShoppingCart } from "lucide-react";
import { allProducts } from "@/lib/products";
import { useCart } from "@/lib/cartContext";
import { useToast } from "@/hooks/use-toast";

const categories = ["all", "sneakers", "running", "casual"];

export const Shop = (): JSX.Element => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const filteredProducts = activeCategory === "all"
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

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
    toast({ title: "Added to cart!", description: `${product.name} added. View your cart to change size.` });
  };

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
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-shop-title">
              Our Shop
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              Discover our full range of premium footwear. From everyday comfort to statement pieces, find the perfect pair for every occasion.
            </p>
          </div>
        </div>
      </div>

      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-12">
            <div className="flex items-center gap-3 flex-wrap">
              <SlidersHorizontal className="w-5 h-5 text-[#1f2524]/60" />
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  className={`h-auto px-5 py-2.5 rounded-[100px] font-semibold text-sm capitalize ${
                    activeCategory === cat
                      ? "bg-[#1d4840] hover:bg-[#1d4840]/90 text-white"
                      : "border-2 border-[#1f252417] hover:bg-transparent text-[#1f2524]"
                  }`}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`button-filter-${cat}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
            <p className="font-medium text-[#1f2524]/60 text-sm" data-testid="text-product-count">
              {filteredProducts.length} products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="bg-[#f7f7f7] border-0 rounded-3xl overflow-hidden"
                data-testid={`card-product-${product.id}`}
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
                      data-testid={`button-wishlist-${product.id}`}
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
                      data-testid={`button-add-cart-${product.id}`}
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

      <Footer />
    </div>
  );
};
