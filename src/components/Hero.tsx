import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Zap } from "lucide-react";
import heroImage from "@/assets/hero-service.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional automotive service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl animate-slide-up">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-primary font-semibold">Welcome to AutoConnect</span>
          </div>
          
          <h1 className="mb-6">
            Your Complete Automotive Service Marketplace
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Connect with trusted service providers, find quality car parts, and get instant assistance 
            when you need it most. All in one platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="text-lg gap-2 gradient-primary">
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg">
              Learn More
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Scheduled</span>
              </div>
              <p className="text-2xl font-bold">Services</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium text-muted-foreground">Quick</span>
              </div>
              <p className="text-2xl font-bold">Support</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-sm font-medium text-muted-foreground mb-2">Up to</div>
              <p className="text-2xl font-bold">12km Range</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-sm font-medium text-muted-foreground mb-2">Smart</div>
              <p className="text-2xl font-bold">Pricing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
