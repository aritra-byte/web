import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Book, User, Wrench, Package, Shield, Code, Server } from "lucide-react";

const Documentation = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Header */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-primary text-primary-foreground">
                <Book className="w-3 h-3 mr-1" />
                Documentation
              </Badge>
              <h1 className="mb-4">Complete Platform Documentation</h1>
              <p className="text-xl text-muted-foreground">
                Comprehensive guides for users, service providers, manufacturers, and administrators
              </p>
            </div>
          </div>
        </section>

        {/* Documentation Tabs */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="users">End Users</TabsTrigger>
                <TabsTrigger value="providers">Service Providers</TabsTrigger>
                <TabsTrigger value="manufacturers">Manufacturers</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Platform Overview
                    </CardTitle>
                    <CardDescription>
                      Understanding the AutoConnect ecosystem
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">What is AutoConnect?</h3>
                      <p className="text-muted-foreground">
                        AutoConnect is a comprehensive automotive service marketplace that connects three key stakeholders:
                        end users who need automotive services, service providers who deliver those services, and 
                        manufacturers who supply quality car parts.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Core Features</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Dual service model: Scheduled and Quick/Emergency services</li>
                        <li>Dynamic pricing based on distance, weather, traffic, and situation</li>
                        <li>Range-based service delivery (8-12km depending on service type)</li>
                        <li>Integrated parts marketplace</li>
                        <li>Real-time tracking and notifications</li>
                        <li>Secure payment processing</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Applications</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Code className="w-5 h-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Web Application</p>
                          <p className="text-sm text-muted-foreground">
                            Full-featured platform for all user types
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Server className="w-5 h-5 text-secondary mt-0.5" />
                        <div>
                          <p className="font-medium">Mobile Apps</p>
                          <p className="text-sm text-muted-foreground">
                            iOS and Android applications for users and providers
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Technology Stack</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Badge variant="outline">React & TypeScript</Badge>
                      <Badge variant="outline">Real-time Tracking</Badge>
                      <Badge variant="outline">Payment Integration</Badge>
                      <Badge variant="outline">GPS & Maps</Badge>
                      <Badge variant="outline">Cloud Infrastructure</Badge>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* End Users Tab */}
              <TabsContent value="users" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      End User Guide
                    </CardTitle>
                    <CardDescription>
                      How to use AutoConnect as a customer
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Getting Started</h3>
                      <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li>Create your account with email or phone number</li>
                        <li>Complete your profile with vehicle information</li>
                        <li>Add payment methods for seamless checkout</li>
                        <li>Enable location services for accurate service delivery</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Booking Scheduled Services</h3>
                      <p className="text-muted-foreground mb-2">
                        Perfect for planned maintenance and regular car care:
                      </p>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                        <li>Browse available services (car wash, home repair, maintenance)</li>
                        <li>Select your preferred date and time slot</li>
                        <li>Enter your location for home service</li>
                        <li>Review pricing and confirm booking</li>
                        <li>Track service provider arrival</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Quick/Emergency Services</h3>
                      <p className="text-muted-foreground mb-2">
                        For roadside emergencies and urgent needs:
                      </p>
                      <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4 space-y-3">
                        <div>
                          <p className="font-medium text-secondary mb-1">Quick Repair (8km range)</p>
                          <p className="text-sm text-muted-foreground">
                            Instant assistance for minor repairs and fixes on the road
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-secondary mb-1">Towing Service (12km range)</p>
                          <p className="text-sm text-muted-foreground">
                            Professional towing when your vehicle can't be repaired on-site
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-secondary mb-1">Instant Car Wash (10km range)</p>
                          <p className="text-sm text-muted-foreground">
                            Quick cleaning services at your location
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Buying Car Parts</h3>
                      <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li>Search for parts by name, category, or vehicle model</li>
                        <li>Compare prices from different manufacturers</li>
                        <li>Check part compatibility with your vehicle</li>
                        <li>Read reviews and ratings from other users</li>
                        <li>Add to cart and proceed to secure checkout</li>
                        <li>Track delivery in real-time</li>
                      </ol>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Service Providers Tab */}
              <TabsContent value="providers" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-secondary" />
                      Service Provider Guide
                    </CardTitle>
                    <CardDescription>
                      How to offer services on AutoConnect
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Registration Process</h3>
                      <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li>Apply as a service provider through the web portal</li>
                        <li>Submit required business licenses and certifications</li>
                        <li>Complete background verification process</li>
                        <li>Set up your service profile with specializations</li>
                        <li>Configure service areas and availability</li>
                        <li>Connect your payment account for receiving payments</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Service Types You Can Offer</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Towing Services</p>
                          <Badge variant="secondary" className="mb-2">12km Range</Badge>
                          <p className="text-sm text-muted-foreground">
                            Professional towing for disabled vehicles
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Quick Repairs</p>
                          <Badge variant="secondary" className="mb-2">8km Range</Badge>
                          <p className="text-sm text-muted-foreground">
                            Roadside repairs and emergency fixes
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Car Wash</p>
                          <Badge variant="secondary" className="mb-2">10km Range</Badge>
                          <p className="text-sm text-muted-foreground">
                            Mobile car washing services
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Home Repairs</p>
                          <Badge variant="secondary" className="mb-2">Scheduled</Badge>
                          <p className="text-sm text-muted-foreground">
                            At-home vehicle maintenance and repairs
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Managing Bookings</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Receive real-time notifications for new booking requests</li>
                        <li>Accept or decline based on availability and capability</li>
                        <li>Update job status throughout service delivery</li>
                        <li>Communicate with customers through in-app messaging</li>
                        <li>Upload service completion photos and notes</li>
                        <li>Collect payment automatically through the platform</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Pricing & Earnings</h3>
                      <p className="text-muted-foreground mb-2">
                        AutoConnect uses dynamic pricing that considers:
                      </p>
                      <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                        <p className="text-sm"><span className="font-medium">Distance:</span> Travel distance to customer location</p>
                        <p className="text-sm"><span className="font-medium">Weather:</span> Adverse weather conditions increase pricing</p>
                        <p className="text-sm"><span className="font-medium">Traffic:</span> Heavy traffic affects pricing</p>
                        <p className="text-sm"><span className="font-medium">Situation:</span> Emergency services command premium rates</p>
                        <p className="text-sm"><span className="font-medium">Time:</span> Late night or early morning adjustments</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Manufacturers Tab */}
              <TabsContent value="manufacturers" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-accent" />
                      Manufacturer Guide
                    </CardTitle>
                    <CardDescription>
                      How to sell car parts on AutoConnect
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Becoming a Seller</h3>
                      <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li>Register as a manufacturer/parts seller</li>
                        <li>Submit business registration and tax documents</li>
                        <li>Complete product quality verification</li>
                        <li>Set up your storefront and brand profile</li>
                        <li>Configure shipping and fulfillment options</li>
                        <li>Connect your payment receiving account</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Listing Products</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Upload high-quality product images (minimum 5 images per product)</li>
                        <li>Provide detailed specifications and compatibility information</li>
                        <li>Set competitive pricing and offer bulk discounts</li>
                        <li>Include warranty information and return policy</li>
                        <li>Add part numbers and cross-reference compatibility</li>
                        <li>Maintain accurate inventory levels</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Product Categories</h3>
                      <div className="grid md:grid-cols-3 gap-3">
                        <Badge variant="outline" className="justify-center py-2">Engine Components</Badge>
                        <Badge variant="outline" className="justify-center py-2">Brake Systems</Badge>
                        <Badge variant="outline" className="justify-center py-2">Suspension Parts</Badge>
                        <Badge variant="outline" className="justify-center py-2">Electrical Systems</Badge>
                        <Badge variant="outline" className="justify-center py-2">Filters & Fluids</Badge>
                        <Badge variant="outline" className="justify-center py-2">Body Parts</Badge>
                        <Badge variant="outline" className="justify-center py-2">Interior Accessories</Badge>
                        <Badge variant="outline" className="justify-center py-2">Exterior Accessories</Badge>
                        <Badge variant="outline" className="justify-center py-2">Performance Parts</Badge>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Order Management</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Receive instant notifications for new orders</li>
                        <li>Process orders within 24 hours</li>
                        <li>Print shipping labels directly from the platform</li>
                        <li>Update tracking information for customers</li>
                        <li>Handle returns and refunds through the system</li>
                        <li>Monitor inventory and restock alerts</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Quality Standards</h3>
                      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-3">
                          All parts must meet our quality standards:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Genuine OEM or certified aftermarket parts only</li>
                          <li>Minimum 6-month warranty on all parts</li>
                          <li>Accurate product descriptions and specifications</li>
                          <li>Proper packaging to prevent shipping damage</li>
                          <li>Responsive customer service for inquiries</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Admin Tab */}
              <TabsContent value="admin" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Admin Panel Documentation
                    </CardTitle>
                    <CardDescription>
                      Platform administration and management
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Dashboard Overview</h3>
                      <p className="text-muted-foreground mb-3">
                        The admin dashboard provides comprehensive insights into:
                      </p>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Real-time active bookings and service requests</li>
                        <li>Revenue analytics and financial reports</li>
                        <li>User activity and engagement metrics</li>
                        <li>Service provider performance tracking</li>
                        <li>Manufacturer sales and inventory stats</li>
                        <li>System health and technical monitoring</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">User Management</h3>
                      <div className="space-y-3">
                        <div className="border-l-4 border-primary pl-4">
                          <p className="font-medium mb-1">End Users</p>
                          <p className="text-sm text-muted-foreground">
                            View profiles, booking history, manage accounts, handle support tickets
                          </p>
                        </div>
                        <div className="border-l-4 border-secondary pl-4">
                          <p className="font-medium mb-1">Service Providers</p>
                          <p className="text-sm text-muted-foreground">
                            Verify credentials, approve/suspend providers, monitor service quality
                          </p>
                        </div>
                        <div className="border-l-4 border-accent pl-4">
                          <p className="font-medium mb-1">Manufacturers</p>
                          <p className="text-sm text-muted-foreground">
                            Review product listings, quality checks, sales monitoring
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Pricing & Commission</h3>
                      <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                        <p className="text-sm text-muted-foreground">
                          Configure dynamic pricing parameters:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Base rates for each service type</li>
                          <li>Distance multipliers (per km)</li>
                          <li>Weather condition adjustments</li>
                          <li>Traffic surge pricing thresholds</li>
                          <li>Emergency service premium rates</li>
                          <li>Platform commission percentages</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">System Configuration</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Service range settings (8km, 10km, 12km limits)</li>
                        <li>Payment gateway configuration</li>
                        <li>Notification templates and settings</li>
                        <li>API integrations (maps, weather, traffic)</li>
                        <li>Security and compliance settings</li>
                        <li>Backup and data retention policies</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Reports & Analytics</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Financial Reports</p>
                          <p className="text-sm text-muted-foreground">
                            Revenue, commissions, payouts, refunds
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Usage Statistics</p>
                          <p className="text-sm text-muted-foreground">
                            Bookings, active users, popular services
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Performance Metrics</p>
                          <p className="text-sm text-muted-foreground">
                            Provider ratings, completion rates
                          </p>
                        </div>
                        <div className="border rounded-lg p-4">
                          <p className="font-medium mb-2">Marketplace Analytics</p>
                          <p className="text-sm text-muted-foreground">
                            Parts sales, top products, inventory
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Documentation;
