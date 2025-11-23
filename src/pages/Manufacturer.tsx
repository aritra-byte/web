import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, Shield, Globe } from "lucide-react";

const Manufacturer = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Marketplace</Badge>
              <h1 className="mb-6">Sell Your Parts</h1>
              <p className="text-lg text-muted-foreground">
                Join our marketplace and reach thousands of customers looking for quality automotive parts
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="mb-6">Why Sell on Gofix?</h2>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <Globe className="w-8 h-8 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Wide Reach</h4>
                        <p className="text-muted-foreground">Access to thousands of customers and service providers</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <TrendingUp className="w-8 h-8 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Increase Sales</h4>
                        <p className="text-muted-foreground">Boost your revenue with our growing customer base</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Trusted Platform</h4>
                        <p className="text-muted-foreground">Secure transactions and verified customer reviews</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <Package className="w-8 h-8 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Easy Management</h4>
                        <p className="text-muted-foreground">Simple inventory management and order tracking</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Manufacturer Registration</CardTitle>
                  <p className="text-muted-foreground">Start selling your parts today</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" placeholder="Your Company Name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Contact Name</Label>
                      <Input id="contactName" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" placeholder="Sales Manager" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Business Email</Label>
                    <Input id="email" type="email" placeholder="sales@company.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" placeholder="https://yourcompany.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="partTypes">Part Categories</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select primary category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engine">Engine Parts</SelectItem>
                        <SelectItem value="brake">Brake Systems</SelectItem>
                        <SelectItem value="electrical">Electrical Components</SelectItem>
                        <SelectItem value="body">Body Parts</SelectItem>
                        <SelectItem value="filters">Filters & Fluids</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Company Description</Label>
                    <Textarea id="description" placeholder="Tell us about your company and products..." rows={4} />
                  </div>
                  <Button className="w-full gradient-primary">Submit Application</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Popular Part Categories</h2>
              <p className="text-muted-foreground">High-demand categories on our platform</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="text-center">
                  <Package className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle>Engine Parts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Pistons, gaskets, belts, and engine components</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Package className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <CardTitle>Brake Systems</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Brake pads, rotors, calipers, and brake fluids</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Package className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle>Electrical</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Batteries, alternators, starters, and wiring</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Manufacturer;