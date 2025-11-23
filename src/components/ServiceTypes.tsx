import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Zap, Clock, MapPin, DollarSign, CloudRain } from "lucide-react";
import { Link } from "react-router-dom";
import quickServiceImage from "@/assets/quick-service.jpg";

const ServiceTypes = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Two Ways to Get Service</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose between scheduled services or instant help when emergencies strike
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Scheduled Services */}
          <Card className="overflow-hidden border-2 hover:shadow-2xl transition-shadow">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary-foreground" />
                </div>
                <Badge variant="outline" className="text-sm">Plan Ahead</Badge>
              </div>
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-3xl mb-2">Scheduled Services</CardTitle>
                <CardDescription className="text-base">
                  Book services at your convenience with flexible time slots
                </CardDescription>
              </CardHeader>
            </div>
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Flexible Timing</h4>
                    <p className="text-sm text-muted-foreground">
                      Choose your preferred date and time slot
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Home Service</h4>
                    <p className="text-sm text-muted-foreground">
                      Car wash and repair at your location
                    </p>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4 mt-6">
                  <p className="text-sm font-medium mb-2">Perfect for:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Regular Maintenance</Badge>
                    <Badge variant="secondary">Car Wash</Badge>
                    <Badge variant="secondary">Home Repairs</Badge>
                  </div>
                  <Button className="w-full" asChild>
                    <Link to="/booking">Schedule Service</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Services */}
          <Card className="overflow-hidden border-2 hover:shadow-2xl transition-shadow">
            <div className="relative h-48">
              <img 
                src={quickServiceImage} 
                alt="Quick emergency service"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <Zap className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">Emergency</Badge>
                </div>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-3xl mb-2">Quick Services</CardTitle>
              <CardDescription className="text-base">
                Instant help when you need it most - roadside emergencies covered
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Instant Response</h4>
                    <p className="text-sm text-muted-foreground">
                      Quick repair (8km), Towing (12km), Car wash (10km)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Dynamic Pricing</h4>
                    <p className="text-sm text-muted-foreground">
                      Fair pricing based on distance, weather, traffic & situation
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CloudRain className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">All Conditions</h4>
                    <p className="text-sm text-muted-foreground">
                      Available even in challenging weather conditions
                    </p>
                  </div>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4 mt-6 border border-secondary/20">
                  <p className="text-sm font-medium mb-2">Perfect for:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Breakdowns</Badge>
                    <Badge variant="secondary">Accidents</Badge>
                    <Badge variant="secondary">Emergencies</Badge>
                  </div>
                  <Button variant="secondary" className="w-full" asChild>
                    <Link to="/booking">Get Instant Help</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ServiceTypes;
