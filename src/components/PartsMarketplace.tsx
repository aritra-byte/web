import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, Truck, CheckCircle } from "lucide-react";
import partsImage from "@/assets/parts-illustration.jpg";

const PartsMarketplace = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <Badge className="mb-4 bg-accent text-accent-foreground">Parts Marketplace</Badge>
            <h2 className="mb-6">Premium Car Parts from Trusted Manufacturers</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Browse and purchase high-quality car parts directly from verified manufacturers. 
              Get genuine parts with warranty and fast delivery.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Genuine Parts Only</h4>
                  <p className="text-sm text-muted-foreground">
                    All parts are authentic and come with manufacturer warranty
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Truck className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Fast Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Quick shipping with real-time tracking for all orders
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <ShoppingCart className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Easy Shopping</h4>
                  <p className="text-sm text-muted-foreground">
                    Simple search, compare prices, and secure checkout
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" className="gradient-accent">
              <Package className="w-5 h-5 mr-2" />
              Browse Parts
            </Button>
          </div>

          <div className="order-1 lg:order-2">
            <Card className="overflow-hidden border-2 shadow-xl">
              <CardHeader className="bg-gradient-to-br from-accent/10 to-accent/5">
                <CardTitle className="text-2xl">Featured Categories</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <img 
                  src={partsImage} 
                  alt="Car parts"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 grid grid-cols-2 gap-3">
                  <Badge variant="outline" className="justify-center py-2">Engine Parts</Badge>
                  <Badge variant="outline" className="justify-center py-2">Brake Systems</Badge>
                  <Badge variant="outline" className="justify-center py-2">Suspension</Badge>
                  <Badge variant="outline" className="justify-center py-2">Electronics</Badge>
                  <Badge variant="outline" className="justify-center py-2">Filters & Oils</Badge>
                  <Badge variant="outline" className="justify-center py-2">Body Parts</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartsMarketplace;
