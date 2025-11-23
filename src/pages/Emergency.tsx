import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Phone, MapPin, Clock } from "lucide-react";

const Emergency = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section className="py-20 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 bg-red-100 text-red-800">Emergency Services</Badge>
              <h1 className="mb-6 text-red-900">24/7 Emergency Help</h1>
              <p className="text-lg text-muted-foreground">
                Get immediate assistance for breakdowns, accidents, and roadside emergencies
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-red-200">
                <CardHeader>
                  <AlertTriangle className="w-12 h-12 text-red-600 mb-4" />
                  <CardTitle>Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">Car won't start or mechanical failure</p>
                  <Button className="w-full bg-red-600 hover:bg-red-700">Get Help</Button>
                </CardContent>
              </Card>

              <Card className="border-orange-200">
                <CardHeader>
                  <Phone className="w-12 h-12 text-orange-600 mb-4" />
                  <CardTitle>Towing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">24/7 towing service within 12km</p>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">Call Tow</Button>
                </CardContent>
              </Card>

              <Card className="border-yellow-200">
                <CardHeader>
                  <MapPin className="w-12 h-12 text-yellow-600 mb-4" />
                  <CardTitle>Roadside</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">Quick repairs and jump starts</p>
                  <Button className="w-full bg-yellow-600 hover:bg-yellow-700">Request Service</Button>
                </CardContent>
              </Card>

              <Card className="border-blue-200">
                <CardHeader>
                  <Clock className="w-12 h-12 text-blue-600 mb-4" />
                  <CardTitle>24/7 Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">Round-the-clock assistance</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Contact Support</Button>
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

export default Emergency;