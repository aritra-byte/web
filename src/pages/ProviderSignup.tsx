import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wrench, Car, Truck, CheckCircle } from "lucide-react";

const ProviderSignup = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Join Our Network</Badge>
              <h1 className="mb-6">Become a Service Provider</h1>
              <p className="text-lg text-muted-foreground">
                Join thousands of trusted automotive service providers and grow your business
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="mb-6">Why Join Gofix?</h2>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Verified Customers</h4>
                        <p className="text-muted-foreground">Connect with pre-verified customers who need your services</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Flexible Schedule</h4>
                        <p className="text-muted-foreground">Work on your own terms with flexible scheduling options</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Secure Payments</h4>
                        <p className="text-muted-foreground">Get paid securely and on time for all completed services</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Provider Application</CardTitle>
                  <p className="text-muted-foreground">Fill out the form to join our network</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="serviceType">Service Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="repair">Auto Repair</SelectItem>
                        <SelectItem value="towing">Towing Service</SelectItem>
                        <SelectItem value="carwash">Car Wash</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input id="experience" type="number" placeholder="5" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Business Description</Label>
                    <Textarea id="description" placeholder="Tell us about your business..." rows={4} />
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
              <h2 className="mb-4">Service Categories</h2>
              <p className="text-muted-foreground">Choose your specialty and start earning</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="text-center">
                  <Wrench className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle>Auto Repair</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Mechanical repairs, diagnostics, and maintenance services</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Truck className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <CardTitle>Towing Service</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Emergency towing and roadside assistance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Car className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle>Car Wash</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">Mobile car washing and detailing services</p>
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

export default ProviderSignup;