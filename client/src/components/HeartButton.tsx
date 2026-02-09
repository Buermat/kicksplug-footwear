import { useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlistContext";

interface HeartButtonProps {
  productId: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function HeartButton({ productId, size = "md", className = "" }: HeartButtonProps) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [animating, setAnimating] = useState(false);
  const liked = isWishlisted(productId);

  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12 sm:w-14 sm:h-14",
    lg: "w-14 h-14",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5 sm:w-6 sm:h-6",
    lg: "w-6 h-6",
  };

  const handleClick = () => {
    const wasLiked = liked;
    toggleWishlist(productId);
    if (!wasLiked) {
      setAnimating(true);
      setTimeout(() => setAnimating(false), 600);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-colors relative ${className}`}
      data-testid={`button-wishlist-${productId}`}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart
        className={`${iconSizes[size]} transition-all duration-200 ${
          liked
            ? "fill-[#f36202] text-[#f36202]"
            : "fill-none text-[#1f2524]"
        } ${animating ? "heart-pop" : ""}`}
      />
      {animating && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Heart
            className={`${iconSizes[size]} fill-[#f36202] text-[#f36202] heart-burst`}
          />
        </div>
      )}
    </button>
  );
}
