import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Zap, CheckCircle, ArrowRight, Navigation2, Map } from "lucide-react";
import { useState, useEffect } from "react";
import { useError } from "@/contexts/ErrorContext";

// Add these types for Google Maps
declare global {
  interface Window {
    google: any;
  }
}

interface Location {
  lat: number;
  lng: number;
  address: string;
}

const Booking = () => {
  const [bookingType, setBookingType] = useState<'scheduled' | 'instant' | null>(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    vehicleInfo: '',
    location: '',
    description: '',
    date: '',
    time: '',
    contactInfo: ''
  });
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [map, setMap] = useState<any>(null);
  const [marker, setMarker] = useState<any>(null);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const { showError } = useError();

  // Get API key from Vite environment variables
  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Initialize Google Maps
  useEffect(() => {
    if (showMap && !window.google) {
      loadGoogleMapsScript();
    } else if (showMap && window.google) {
      initializeMap();
    }
  }, [showMap]);

  const loadGoogleMapsScript = () => {
    if (!googleMapsApiKey) {
      console.warn('Google Maps API key is not configured');
      return;
    }
    
    // Check if script is already loaded
    if (document.querySelector(`script[src*="googleapis.com/maps/api/js"]`)) {
      if (window.google) {
        initializeMap();
      }
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      console.log('Google Maps script loaded successfully');
      initializeMap();
    };
    script.onerror = () => {
      console.error('Failed to load Google Maps');
    };
    document.head.appendChild(script);
  };

  const initializeMap = () => {
    if (!document.getElementById('map')) {
      return;
    }

    try {
      const defaultCenter = currentLocation 
        ? { lat: currentLocation.lat, lng: currentLocation.lng }
        : { lat: 40.7128, lng: -74.0060 };

      const mapInstance = new window.google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: defaultCenter,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true,
      });

      let markerInstance = null;
      
      if (currentLocation) {
        markerInstance = new window.google.maps.Marker({
          position: defaultCenter,
          map: mapInstance,
          title: 'Your Location',
          draggable: true,
        });

        mapInstance.addListener('click', (e: any) => {
          const clickedLocation = {
            lat: e.latLng.lat(),
            lng: e.latLng.lng()
          };
          
          if (markerInstance) {
            markerInstance.setPosition(clickedLocation);
          } else {
            markerInstance = new window.google.maps.Marker({
              position: clickedLocation,
              map: mapInstance,
              draggable: true,
            });
          }
          
          reverseGeocode(clickedLocation.lat, clickedLocation.lng);
        });

        markerInstance.addListener('dragend', () => {
          const newPosition = markerInstance.getPosition();
          reverseGeocode(newPosition.lat(), newPosition.lng());
        });
      }

      // Add search box
      const input = document.getElementById('location-search') as HTMLInputElement;
      if (input && window.google.maps.places) {
        const searchBox = new window.google.maps.places.SearchBox(input);
        
        mapInstance.addListener('bounds_changed', () => {
          searchBox.setBounds(mapInstance.getBounds());
        });

        searchBox.addListener('places_changed', () => {
          const places = searchBox.getPlaces();
          if (places.length === 0) return;

          const place = places[0];
          if (!place.geometry || !place.geometry.location) return;

          mapInstance.setCenter(place.geometry.location);
          mapInstance.setZoom(17);

          if (markerInstance) {
            markerInstance.setPosition(place.geometry.location);
          } else {
            markerInstance = new window.google.maps.Marker({
              position: place.geometry.location,
              map: mapInstance,
              draggable: true,
            });
          }

          handleInputChange('location', place.formatted_address || '');
          setCurrentLocation({
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
            address: place.formatted_address || ''
          });
        });
      }

      setMap(mapInstance);
      setMarker(markerInstance);
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  };

  const reverseGeocode = (lat: number, lng: number) => {
    if (!window.google) {
      return;
    }

    try {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results: any[], status: string) => {
        if (status === 'OK' && results[0]) {
          const address = results[0].formatted_address;
          handleInputChange('location', address);
          setCurrentLocation({ lat, lng, address });
        } else {
          // Use coordinates directly
          handleInputChange('location', `Location: ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`);
          setCurrentLocation({ lat, lng, address: '' });
        }
      });
    } catch (error) {
      // Use coordinates directly on error
      handleInputChange('location', `Location: ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`);
      setCurrentLocation({ lat, lng, address: '' });
    }
  };

  // Simple geolocation without external API calls
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      showError('Geolocation is not supported by this browser');
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          console.log('Got coordinates:', latitude, longitude);
          
          // Use Google Maps if available
          if (window.google) {
            reverseGeocode(latitude, longitude);
          } else {
            // Directly use coordinates without external API calls
            const locationText = `Current Location: ${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E`;
            handleInputChange('location', locationText);
            setCurrentLocation({ 
              lat: latitude, 
              lng: longitude, 
              address: locationText 
            });
          }
          
          setIsGettingLocation(false);
          setShowMap(true);
        } catch (error) {
          console.error('Error processing location:', error);
          showError('Failed to process location data');
          setIsGettingLocation(false);
        }
      },
      (error) => {
        let errorMessage = 'Failed to get your location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable. Please check your device location services.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'An unexpected error occurred while getting your location.';
        }
        showError(errorMessage);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }
    );
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = () => {
    if (step === 1 && !formData.serviceType) {
      showError('Please select a service type');
      return false;
    }
    if (step === 2 && (!formData.vehicleInfo || !formData.location)) {
      showError('Please fill in all required fields');
      return false;
    }
    if (step === 3 && bookingType === 'scheduled' && (!formData.date || !formData.time)) {
      showError('Please select date and time');
      return false;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const resetBooking = () => {
    setBookingType(null);
    setStep(1);
    setShowMap(false);
    setFormData({
      serviceType: '',
      vehicleInfo: '',
      location: '',
      description: '',
      date: '',
      time: '',
      contactInfo: ''
    });
    setCurrentLocation(null);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="mb-6">Book Your Service</h1>
              <p className="text-lg text-muted-foreground">
                Schedule your automotive service with trusted providers in your area
              </p>
            </div>
          </div>
        </section>

        {!bookingType ? (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/50" onClick={() => setBookingType('scheduled')}>
                  <CardHeader className="text-center">
                    <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
                    <CardTitle className="text-2xl">Scheduled Service</CardTitle>
                    <Badge className="w-fit mx-auto">Plan Ahead</Badge>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-6">Book maintenance and repairs at your convenience with flexible scheduling</p>
                    <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                      <li>• Choose your preferred date & time</li>
                      <li>• Home service available</li>
                      <li>• Best for routine maintenance</li>
                    </ul>
                    <Button className="w-full gradient-primary">Schedule Service</Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-secondary/50" onClick={() => setBookingType('instant')}>
                  <CardHeader className="text-center">
                    <Zap className="w-16 h-16 text-secondary mx-auto mb-4" />
                    <CardTitle className="text-2xl">Instant Service</CardTitle>
                    <Badge variant="secondary" className="w-fit mx-auto">Emergency</Badge>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-6">Get immediate help for breakdowns and emergencies</p>
                    <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                      <li>• 15-30 minute response time</li>
                      <li>• 24/7 availability</li>
                      <li>• Perfect for emergencies</li>
                    </ul>
                    <Button variant="secondary" className="w-full">Get Instant Help</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        ) : (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    {bookingType === 'scheduled' ? (
                      <Calendar className="w-8 h-8 text-primary" />
                    ) : (
                      <Zap className="w-8 h-8 text-secondary" />
                    )}
                    <div>
                      <h2 className="text-2xl font-bold">
                        {bookingType === 'scheduled' ? 'Schedule Service' : 'Instant Service'}
                      </h2>
                      <p className="text-muted-foreground">Step {step} of 4</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={resetBooking}>Change Type</Button>
                </div>

                <div className="flex justify-between mb-8">
                  {[1, 2, 3, 4].map((stepNum) => (
                    <div key={stepNum} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        stepNum < step ? 'bg-primary text-primary-foreground' :
                        stepNum === step ? 'bg-primary/20 text-primary border-2 border-primary' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {stepNum < step ? <CheckCircle className="w-4 h-4" /> : stepNum}
                      </div>
                      {stepNum < 4 && (
                        <ArrowRight className={`w-4 h-4 mx-2 ${
                          stepNum < step ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>

                <Card>
                  <CardContent className="p-6">
                    {step === 1 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold mb-4">Select Service Type</h3>
                        <div className="space-y-2">
                          <Label>Service Needed</Label>
                          <Select onValueChange={(value) => handleInputChange('serviceType', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose service type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="oil-change">Oil Change</SelectItem>
                              <SelectItem value="brake-repair">Brake Repair</SelectItem>
                              <SelectItem value="engine-repair">Engine Repair</SelectItem>
                              <SelectItem value="car-wash">Car Wash</SelectItem>
                              <SelectItem value="towing">Towing Service</SelectItem>
                              <SelectItem value="battery">Battery Service</SelectItem>
                              <SelectItem value="tire">Tire Service</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Service Description</Label>
                          <Textarea 
                            placeholder="Describe your service needs..."
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                          />
                        </div>
                        <Button className="w-full" onClick={nextStep}>Continue</Button>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold mb-4">Vehicle & Location</h3>
                        
                        <div className="space-y-2">
                          <Label>Vehicle Information</Label>
                          <Input 
                            placeholder="e.g., 2020 Honda Civic"
                            value={formData.vehicleInfo}
                            onChange={(e) => handleInputChange('vehicleInfo', e.target.value)}
                          />
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Label>Service Location</Label>
                            {!googleMapsApiKey && (
                              <Badge variant="outline" className="text-xs">
                                Add API Key for Maps
                              </Badge>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <Input 
                              id="location-search"
                              placeholder="Enter your address or use location button"
                              value={formData.location}
                              onChange={(e) => handleInputChange('location', e.target.value)}
                              className="flex-1"
                            />
                            <Button 
                              type="button"
                              variant="outline" 
                              onClick={getCurrentLocation}
                              disabled={isGettingLocation}
                              className="px-3"
                            >
                              {isGettingLocation ? (
                                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <Navigation2 className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                          
                          {googleMapsApiKey && (
                            <Button 
                              type="button"
                              variant="outline" 
                              size="sm"
                              onClick={() => setShowMap(!showMap)}
                              className="flex items-center gap-2 w-full"
                            >
                              <Map className="w-4 h-4" />
                              {showMap ? 'Hide Map' : 'Show Map'}
                            </Button>
                          )}

                          <p className="text-xs text-muted-foreground">
                            Click the location icon to use your current GPS location
                          </p>
                        </div>

                        {showMap && googleMapsApiKey && (
                          <div className="space-y-3">
                            <Label>Select Location on Map</Label>
                            <div 
                              id="map" 
                              className="w-full h-64 rounded-lg border border-border bg-muted/20"
                              style={{ minHeight: '256px' }}
                            />
                            <p className="text-xs text-muted-foreground">
                              Click anywhere on the map to set your location
                            </p>
                          </div>
                        )}

                        <div className="flex gap-3 pt-4">
                          <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                          <Button className="flex-1" onClick={nextStep}>Continue</Button>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold mb-4">
                          {bookingType === 'scheduled' ? 'Select Date & Time' : 'Contact Information'}
                        </h3>
                        {bookingType === 'scheduled' ? (
                          <>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Preferred Date</Label>
                                <Input 
                                  type="date"
                                  value={formData.date}
                                  onChange={(e) => handleInputChange('date', e.target.value)}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Preferred Time</Label>
                                <Select onValueChange={(value) => handleInputChange('time', value)}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select time" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="09:00">9:00 AM</SelectItem>
                                    <SelectItem value="10:00">10:00 AM</SelectItem>
                                    <SelectItem value="11:00">11:00 AM</SelectItem>
                                    <SelectItem value="14:00">2:00 PM</SelectItem>
                                    <SelectItem value="15:00">3:00 PM</SelectItem>
                                    <SelectItem value="16:00">4:00 PM</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="space-y-2">
                            <Label>Phone Number</Label>
                            <Input 
                              type="tel"
                              placeholder="Your phone number for immediate contact"
                              value={formData.contactInfo}
                              onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                            />
                          </div>
                        )}
                        <div className="flex gap-3">
                          <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                          <Button className="flex-1" onClick={nextStep}>Continue</Button>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-6 text-center">
                        <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Booking Confirmed!</h3>
                          <p className="text-muted-foreground">
                            {bookingType === 'scheduled' 
                              ? 'Your service has been scheduled. You will receive a confirmation shortly.'
                              : 'Help is on the way! A provider will contact you within 15-30 minutes.'
                            }
                          </p>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 text-left">
                          <h4 className="font-semibold mb-2">Booking Summary:</h4>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p><strong>Service:</strong> {formData.serviceType}</p>
                            <p><strong>Vehicle:</strong> {formData.vehicleInfo}</p>
                            <p><strong>Location:</strong> {formData.location}</p>
                            {currentLocation && (
                              <p><strong>Coordinates:</strong> {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}</p>
                            )}
                            {bookingType === 'scheduled' && formData.date && (
                              <p><strong>Date & Time:</strong> {formData.date} at {formData.time}</p>
                            )}
                          </div>
                        </div>
                        <Button className="w-full" onClick={resetBooking}>Book Another Service</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Booking;