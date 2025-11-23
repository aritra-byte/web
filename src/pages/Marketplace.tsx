import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PartsMarketplace from "@/components/PartsMarketplace";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";

const Marketplace = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-accent/10 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 bg-accent text-accent-foreground">Parts Marketplace</Badge>
              <h1 className="mb-6">Find the Perfect Parts for Your Vehicle</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Browse thousands of genuine car parts from verified manufacturers
              </p>
              
              {/* Search Bar */}
              <div className="flex gap-2 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    placeholder="Search for parts (e.g., brake pads, engine oil...)" 
                    className="pl-10"
                  />
                </div>
                <Button size="lg" className="gradient-accent">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <PartsMarketplace />

        {/* Categories Grid */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-center mb-12">Popular Categories</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                "Engine Parts",
                "Brake Systems",
                "Suspension",
                "Electronics",
                "Filters & Oils",
                "Body Parts",
                "Lighting",
                "Interior Parts"
              ].map((category) => (
                <Card key={category} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <h4 className="font-semibold">{category}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
