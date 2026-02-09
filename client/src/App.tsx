import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cartContext";
import { WishlistProvider } from "@/lib/wishlistContext";
import NotFound from "@/pages/not-found";

import { WebsiteDesign } from "@/pages/WebsiteDesign";
import { About } from "@/pages/About";
import { Shop } from "@/pages/Shop";
import { Collection } from "@/pages/Collection";
import { FAQs } from "@/pages/FAQs";
import { Contact } from "@/pages/Contact";
import { ProductDetail } from "@/pages/ProductDetail";
import { Cart } from "@/pages/Cart";
import { Checkout } from "@/pages/Checkout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={WebsiteDesign} />
      <Route path="/about" component={About} />
      <Route path="/shop" component={Shop} />
      <Route path="/collection" component={Collection} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/contact" component={Contact} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/cart" component={Cart} />
      <Route path="/checkout" component={Checkout} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WishlistProvider>
            <Toaster />
            <Router />
          </WishlistProvider>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
