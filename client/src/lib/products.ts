export interface Product {
  id: number;
  name: string;
  color: string;
  price: number;
  priceDisplay: string;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
  sizes: number[];
}

export const allProducts: Product[] = [
  { id: 1, name: "Nike Air Force Classic", color: "White/Black", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/d3b7bb92-fc2d-4c62-afc9-2d6c19fc711e-1-1.png", category: "sneakers", description: "The timeless Nike Air Force brings legendary style and premium comfort. Featuring a durable leather upper, cushioned Air-Sole unit, and classic pivot-point traction pattern.", sizes: [38, 39, 40, 41, 42, 43, 44, 45] },
  { id: 2, name: "Nike Air Force Elite", color: "Grey/White", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/4-image-1-1.png", category: "sneakers", description: "Step up your sneaker game with the Air Force Elite. Premium materials meet street-ready design for a shoe that looks as good as it feels.", sizes: [38, 39, 40, 41, 42, 43, 44, 45] },
  { id: 3, name: "Nike Air Max Runner", color: "Blue/White", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/711fb8d8-3154-4376-a068-0d5439bd6b64-1-1.png", category: "running", description: "Built for the pavement, designed for speed. The Air Max Runner features responsive cushioning and breathable mesh for your daily runs.", sizes: [38, 39, 40, 41, 42, 43, 44] },
  { id: 4, name: "Nike Casual Flex", color: "Black/Grey", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/11-image-1.png", category: "casual", description: "Effortless style for everyday wear. The Casual Flex combines lightweight comfort with a sleek silhouette that pairs with anything.", sizes: [39, 40, 41, 42, 43, 44, 45] },
  { id: 5, name: "Nike Pro Sprint", color: "Red/Black", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/image-14-1.png", category: "running", description: "Engineered for performance. The Pro Sprint delivers explosive energy return and a secure fit for your most intense training sessions.", sizes: [38, 39, 40, 41, 42, 43, 44] },
  { id: 6, name: "Nike Urban Walker", color: "Tan/Brown", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/13-image-1.png", category: "casual", description: "From coffee runs to city walks, the Urban Walker offers all-day comfort with a refined look that transitions seamlessly.", sizes: [39, 40, 41, 42, 43, 44, 45] },
  { id: 7, name: "Nike Street Force", color: "White/Red", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/12-image-1.png", category: "sneakers", description: "Bold street style meets legendary comfort. The Street Force features premium construction and eye-catching design details.", sizes: [38, 39, 40, 41, 42, 43, 44, 45] },
  { id: 8, name: "Nike Air Glide", color: "Navy/White", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/1-hero-image-1.png", category: "running", description: "Float through your runs with the Air Glide. Ultra-responsive foam and a streamlined design make every stride feel effortless.", sizes: [38, 39, 40, 41, 42, 43, 44] },
  { id: 9, name: "Nike Daily Comfort", color: "Green/White", price: 510, priceDisplay: "\u20B5510.00", rating: 4.5, reviews: 125, image: "/figmaAssets/3-image-1.png", category: "casual", description: "Your go-to shoe for everything. The Daily Comfort features plush cushioning and a versatile design that works with any outfit.", sizes: [39, 40, 41, 42, 43, 44, 45] },
];

export function getProductById(id: number): Product | undefined {
  return allProducts.find((p) => p.id === id);
}
