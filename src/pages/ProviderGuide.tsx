import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, DollarSign, Star, Clock, Shield } from "lucide-react";

const ProviderGuide = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Documentation</Badge>
              <h1 className="mb-6">Provider Guide</h1>
              <p className="text-lg text-muted-foreground">
                Everything you need to know to succeed as a Gofix service provider
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="mb-8">
                <CardHeader>
                  <BookOpen className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Getting Started</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">1. Complete Your Profile</h4>
                      <p className="text-muted-foreground">Add your business information, certifications, and service areas to attract customers.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">2. Verify Your Credentials</h4>
                      <p className="text-muted-foreground">Upload required licenses and insurance documents for verification.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">3. Set Your Availability</h4>
                      <p className="text-muted-foreground">Configure your working hours and service radius to receive relevant bookings.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <Users className="w-8 h-8 text-primary mb-2" />
                    <CardTitle>Managing Customers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Respond to booking requests promptly</li>
                      <li>• Communicate clearly about service details</li>
                      <li>• Provide accurate time estimates</li>
                      <li>• Follow up after service completion</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <DollarSign className="w-8 h-8 text-primary mb-2" />
                    <CardTitle>Pricing & Payments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Set competitive and fair pricing</li>
                      <li>• Payments processed within 24 hours</li>
                      <li>• Track earnings in your dashboard</li>
                      <li>• Transparent fee structure</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="mb-8">
                <CardHeader>
                  <Star className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Building Your Reputation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">Be Punctual</h4>
                      <p className="text-sm text-muted-foreground">Arrive on time for all appointments</p>
                    </div>
                    <div className="text-center">
                      <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">Quality Service</h4>
                      <p className="text-sm text-muted-foreground">Deliver high-quality work consistently</p>
                    </div>
                    <div className="text-center">
                      <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-2">Great Communication</h4>
                      <p className="text-sm text-muted-foreground">Keep customers informed throughout</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Service Coverage Areas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Towing Services</h4>
                      <p className="text-muted-foreground">Maximum 12km radius from your base location</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Repair Services</h4>
                      <p className="text-muted-foreground">Maximum 8km radius for on-site repairs</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Car Wash Services</h4>
                      <p className="text-muted-foreground">Maximum 10km radius for mobile car wash</p>
                    </div>
                  </div>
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

export default ProviderGuide;