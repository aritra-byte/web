import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Target, Shield, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">About Us</Badge>
              <h1 className="mb-6">Connecting the Automotive World</h1>
              <p className="text-lg text-muted-foreground">
                AutoConnect is the comprehensive automotive service marketplace that brings together 
                car owners, service providers, and parts manufacturers in one seamless platform.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-center mb-12">Our Mission</h2>
              <p className="text-lg text-muted-foreground text-center mb-16">
                To revolutionize the automotive service industry by creating a trusted, 
                efficient, and transparent marketplace that connects all stakeholders in the ecosystem.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mx-auto mb-4">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">User-Centric</h4>
                    <p className="text-sm text-muted-foreground">
                      Designed with the needs of car owners at the forefront
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mx-auto mb-4">
                      <Target className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">Quality Focus</h4>
                    <p className="text-sm text-muted-foreground">
                      Only verified providers and genuine parts
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-lg gradient-secondary flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">Trust & Safety</h4>
                    <p className="text-sm text-muted-foreground">
                      Secure transactions and verified reviews
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">Fast & Efficient</h4>
                    <p className="text-sm text-muted-foreground">
                      Quick service dispatch and delivery
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-center mb-12">What We Offer</h2>
              
              <div className="space-y-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-3">For Car Owners</h3>
                    <p className="text-muted-foreground">
                      Access to verified service providers for scheduled maintenance, emergency roadside assistance, 
                      instant car wash, and a comprehensive marketplace for genuine car parts. All with transparent 
                      pricing and real-time tracking.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-3">For Service Providers</h3>
                    <p className="text-muted-foreground">
                      A platform to grow your business by connecting with customers who need your services. 
                      Manage bookings efficiently with specialized tools for towing (12km radius), repairs (8km radius), 
                      and instant car wash (10km radius).
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-3">For Manufacturers</h3>
                    <p className="text-muted-foreground">
                      Reach customers directly through our parts marketplace. Sell genuine parts with warranty, 
                      manage inventory, and build your brand reputation with verified reviews.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">10K+</div>
                <p className="text-muted-foreground">Active Users</p>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <p className="text-muted-foreground">Service Providers</p>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">100+</div>
                <p className="text-muted-foreground">Manufacturers</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
