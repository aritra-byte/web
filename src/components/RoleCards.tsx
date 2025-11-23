import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Wrench, Package, ArrowRight } from "lucide-react";

const roles = [
  {
    icon: User,
    title: "End Users",
    description: "Access a wide range of automotive services at your fingertips",
    color: "primary",
    features: [
      "Book scheduled car wash & maintenance",
      "Get instant roadside assistance",
      "Purchase quality car parts",
      "Track service in real-time"
    ]
  },
  {
    icon: Wrench,
    title: "Service Providers",
    description: "Grow your business by connecting with customers who need you",
    color: "secondary",
    features: [
      "Offer towing services (12km range)",
      "Provide quick repairs (8km range)",
      "Instant car wash services (10km)",
      "Flexible scheduling options"
    ]
  },
  {
    icon: Package,
    title: "Manufacturers",
    description: "Expand your reach and sell car parts directly to customers",
    color: "accent",
    features: [
      "List your products easily",
      "Reach targeted customers",
      "Manage inventory efficiently",
      "Competitive marketplace"
    ]
  }
];

const RoleCards = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="mb-4">Built for Everyone</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you need services, provide them, or manufacture parts, we've got you covered
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2"
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-2xl bg-${role.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 text-${role.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {role.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className={`w-5 h-5 text-${role.color} flex-shrink-0 mt-0.5`} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;
