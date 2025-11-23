import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import RoleCards from "@/components/RoleCards";
import ServiceTypes from "@/components/ServiceTypes";
import PartsMarketplace from "@/components/PartsMarketplace";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <RoleCards />
        <ServiceTypes />
        <PartsMarketplace />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
