import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Badge } from "@/components/ui/badge";
import { Check, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "@/assets/logo.jpg";

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    userType: '',
    password: '',
    confirmPassword: ''
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[+]?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s()-]/g, ''));
  };

  const sendEmailOTP = () => {
    if (!formData.firstName.trim()) {
      showError('First name is required');
      return;
    }
    if (!formData.lastName.trim()) {
      showError('Last name is required');
      return;
    }
    if (!formData.email.trim()) {
      showError('Email is required');
      return;
    }
    if (!validateEmail(formData.email)) {
      showError('Please enter a valid email address');
      return;
    }
    if (!formData.phone.trim()) {
      showError('Phone number is required');
      return;
    }
    if (!validatePhone(formData.phone)) {
      showError('Please enter a valid phone number');
      return;
    }
    if (!formData.userType) {
      showError('Please select a user type');
      return;
    }
    if (!formData.password.trim()) {
      showError('Password is required');
      return;
    }
    if (formData.password.length < 6) {
      showError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      showError('Passwords do not match');
      return;
    }
    console.log('Sending email OTP to:', formData.email);
    setStep(2);
  };

  const sendPhoneOTP = () => {
    console.log('Sending phone OTP to:', formData.phone);
    setStep(3);
  };

  const verifyEmailOTP = (otp: string) => {
    if (otp === '123456') {
      setEmailVerified(true);
      sendPhoneOTP();
    }
  };

  const verifyPhoneOTP = (otp: string) => {
    if (otp === '123456') {
      setPhoneVerified(true);
      setStep(4);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <img 
            src={logo} 
            alt="Gofix Logo" 
            className="w-16 h-16 rounded-full object-cover mx-auto mb-4"
          />
          <CardTitle className="text-2xl">Join Gofix</CardTitle>
          <p className="text-muted-foreground">Create your account to get started</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName" 
                    placeholder="John" 
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    placeholder="Doe" 
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="+1 (555) 000-0000" 
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userType">I am a</Label>
                <Select onValueChange={(value) => handleInputChange('userType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select user type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Car Owner</SelectItem>
                    <SelectItem value="provider">Service Provider</SelectItem>
                    <SelectItem value="manufacturer">Parts Manufacturer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Create a password" 
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input 
                  id="confirmPassword" 
                  type="password" 
                  placeholder="Confirm your password" 
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                />
              </div>
              <Button className="w-full gradient-primary" onClick={sendEmailOTP}>
                Continue
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Verify Email</h3>
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit code sent to<br />
                  <span className="font-medium">{formData.email}</span><br />
                  <span className="text-xs text-primary mt-2 block">Demo OTP: 123456</span>
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} onComplete={verifyEmailOTP}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <div className="text-center">
                  <Button variant="link" className="text-sm">
                    Resend code
                  </Button>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Verify Phone</h3>
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit code sent to<br />
                  <span className="font-medium">{formData.phone}</span><br />
                  <span className="text-xs text-primary mt-2 block">Demo OTP: 123456</span>
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} onComplete={verifyPhoneOTP}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <div className="text-center">
                  <Button variant="link" className="text-sm">
                    Resend code
                  </Button>
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Account Created!</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Your account has been successfully created and verified.
                </p>
                <div className="flex justify-center gap-2 mb-4">
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    <Mail className="w-3 h-3 mr-1" />
                    Email Verified
                  </Badge>
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    <Phone className="w-3 h-3 mr-1" />
                    Phone Verified
                  </Badge>
                </div>
              </div>
              <Button className="w-full gradient-primary" asChild>
                <Link to="/login">Continue to Sign In</Link>
              </Button>
            </>
          )}

          {step < 4 && (
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline">
                Sign in
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUp;