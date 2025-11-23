import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Zap, Wrench, Car, MapPin, Clock, Shield, Star } from "lucide-react";

const Services = () => {
  const scheduledServices = [
    {
      title: "Regular Maintenance",
      description: "Oil changes, filter replacements, and routine checkups",
      price: "From $49",
      duration: "1-2 hours",
      icon: Wrench,
    },
    {
      title: "Car Wash & Detailing",
      description: "Professional cleaning and detailing at your location",
      price: "From $29",
      duration: "30-60 mins",
      icon: Car,
    },
    {
      title: "Home Repairs",
      description: "Minor repairs and diagnostics at your convenience",
      price: "From $79",
      duration: "1-3 hours",
      icon: Wrench,
    },
  ];

  const quickServices = [
    {
      title: "Emergency Towing",
      description: "24/7 towing service within 12km radius",
      price: "Dynamic pricing",
      response: "15-30 mins",
      icon: Car,
    },
    {
      title: "Roadside Repair",
      description: "Quick fixes and jump starts within 8km",
      price: "From $39",
      response: "10-20 mins",
      icon: Wrench,
    },
    {
      title: "Instant Car Wash",
      description: "Emergency cleaning service within 10km",
      price: "From $19",
      response: "20-40 mins",
      icon: Car,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Our Services</Badge>
              <h1 className="mb-6">Complete Automotive Care Solutions</h1>
              <p className="text-lg text-muted-foreground">
                From scheduled maintenance to emergency roadside assistance, 
                we've got all your automotive needs covered with professional service providers.
              </p>
            </div>
          </div>
        </section>

        {/* Service Types Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <Card className="border-2 border-primary/20">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Scheduled Services</CardTitle>
                  <p className="text-muted-foreground">Plan ahead for routine maintenance and care</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm">Flexible timing</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm">Home service available</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="text-sm">Quality guaranteed</span>
                    </div>
                  </div>
                  <Button className="w-full">Book Scheduled Service</Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-secondary/20">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Quick Services</CardTitle>
                  <p className="text-muted-foreground">Instant help for emergencies and urgent needs</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-center gap-2">
                      <Zap className="w-4 h-4 text-secondary" />
                      <span className="text-sm">15-30 min response</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <MapPin className="w-4 h-4 text-secondary" />
                      <span className="text-sm">8-12km coverage</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span className="text-sm">24/7 availability</span>
                    </div>
                  </div>
                  <Button variant="secondary" className="w-full">Get Quick Service</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Scheduled Services Detail */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Scheduled Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Book your automotive services in advance with flexible scheduling and home service options
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {scheduledServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="font-semibold">{service.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Duration:</span>
                        <span className="font-semibold">{service.duration}</span>
                      </div>
                    </div>
                    <Button className="w-full" variant="outline">Book Now</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Services Detail */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Quick Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Emergency and urgent automotive services with rapid response times
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {quickServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-secondary/20">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="font-semibold">{service.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Response:</span>
                        <span className="font-semibold">{service.response}</span>
                      </div>
                    </div>
                    <Button className="w-full" variant="secondary">Request Now</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Why Choose Our Services</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Verified Providers</h4>
                  <p className="text-sm text-muted-foreground">All service providers are background checked and verified</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Quality Guaranteed</h4>
                  <p className="text-sm text-muted-foreground">100% satisfaction guarantee on all services</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Wide Coverage</h4>
                  <p className="text-sm text-muted-foreground">Service available across the city with quick response</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">Round-the-clock customer support and emergency services</p>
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

export default Services;