import { Card, CardContent } from "@/components/ui/card";
import { Shield, TrendingUp, Smartphone, Users, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted & Verified",
    description: "All service providers and manufacturers are verified for your safety"
  },
  {
    icon: TrendingUp,
    title: "Dynamic Pricing",
    description: "Fair and transparent pricing based on real-time factors"
  },
  {
    icon: Smartphone,
    title: "Easy to Use",
    description: "Simple booking process with real-time tracking"
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Round-the-clock customer service for all your needs"
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Premium service standards and genuine parts guaranteed"
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Quick turnaround times for both scheduled and emergency services"
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Why Choose AutoConnect</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the most comprehensive automotive service platform with features designed for your convenience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
              >
                <CardContent className="pt-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
