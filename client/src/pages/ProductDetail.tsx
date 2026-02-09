import { useState } from "react";
import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { getProductById } from "@/lib/products";
import { useCart } from "@/lib/cartContext";
import { StarIcon, Minus, Plus, ArrowLeft, ShoppingCart, Check } from "lucide-react";
import { HeartButton } from "@/components/HeartButton";
import { useToast } from "@/hooks/use-toast";

export const ProductDetail = (): JSX.Element => {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id ? parseInt(params.id) : 0;
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="bg-white w-full overflow-x-hidden">
        <div className="relative bg-[#1d4840]">
          <Navbar />
        </div>
        <div className="flex flex-col items-center justify-center py-32 px-4">
          <h1 className="text-2xl font-bold text-[#1f2524] mb-4" data-testid="text-not-found">Product not found</h1>
          <Link href="/shop">
            <Button className="bg-[#1d4840] hover:bg-[#1d4840]/90 text-white rounded-full px-8" data-testid="button-back-shop">
              Back to Shop
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({ title: "Please select a size", description: "Choose your shoe size before adding to cart.", variant: "destructive" });
      return;
    }
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      priceDisplay: product.priceDisplay,
      image: product.image,
      size: selectedSize,
    }, quantity);
    setAdded(true);
    toast({ title: "Added to cart!", description: `${product.name} (Size ${selectedSize}) x${quantity} added.` });
    setTimeout(() => setAdded(false), 2000);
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
      </div>

      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <Link href="/shop">
            <button className="flex items-center gap-2 text-[#1f2524]/60 hover:text-[#1f2524] transition-colors mb-6 sm:mb-8" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm sm:text-base">Back to Shop</span>
            </button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="bg-[#f7f7f7] rounded-3xl p-6 sm:p-10 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-w-[500px] h-[250px] sm:h-[350px] lg:h-[400px] object-contain"
                data-testid="img-product-main"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="inline-block bg-[#1d4840]/10 text-[#1d4840] font-semibold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full w-fit mb-4" data-testid="text-category">
                {product.category}
              </span>
              <div className="flex items-start justify-between gap-4">
                <h1 className="font-bold text-[#1f2524] text-2xl sm:text-3xl lg:text-4xl mb-2" data-testid="text-product-name">
                  {product.name}
                </h1>
                <HeartButton productId={product.id} size="lg" />
              </div>
              <p className="font-medium text-[#1f2524]/60 text-base mb-4" data-testid="text-product-color">{product.color}</p>

              <div className="flex items-center gap-3 mb-6">
                <span className="font-bold text-[#1f2524] text-2xl sm:text-3xl" data-testid="text-product-price">
                  {product.priceDisplay}
                </span>
                <div className="flex items-center gap-1">
                  <StarIcon className="w-5 h-5 fill-current text-yellow-400" />
                  <span className="font-medium text-sm">
                    <span className="text-[#1f2524]">{product.rating} </span>
                    <span className="text-[#1f2524]/60">({product.reviews} reviews)</span>
                  </span>
                </div>
              </div>

              <p className="text-[#1f2524]/70 text-sm sm:text-base leading-relaxed mb-8" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="mb-8">
                <h3 className="font-semibold text-[#1f2524] text-sm mb-3">Select Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-md font-semibold text-sm transition-all ${
                        selectedSize === size
                          ? "bg-[#1d4840] text-white"
                          : "bg-[#f7f7f7] text-[#1f2524] hover:bg-[#1d4840]/10"
                      }`}
                      data-testid={`button-size-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex items-center bg-[#f7f7f7] rounded-full">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="rounded-full"
                    data-testid="button-quantity-minus"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold text-[#1f2524]" data-testid="text-quantity">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-full"
                    data-testid="button-quantity-plus"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className={`flex-1 h-auto py-3.5 rounded-full font-semibold text-base gap-2 transition-all ${
                    added
                      ? "bg-green-600 hover:bg-green-600 text-white"
                      : "bg-[#f36202] hover:bg-[#f36202]/90 text-white"
                  }`}
                  data-testid="button-add-to-cart"
                >
                  {added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                  {added ? "Added!" : "Add to Cart"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
