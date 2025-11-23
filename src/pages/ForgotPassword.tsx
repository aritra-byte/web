import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Mail, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useError } from "@/contexts/ErrorContext";
import logo from "@/assets/logo.jpg";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { showError } = useError();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const sendResetCode = () => {
    if (!email.trim()) {
      showError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      showError('Please enter a valid email address');
      return;
    }
    console.log('Sending reset code to:', email);
    setStep(2);
  };

  const verifyCode = (otp: string) => {
    if (otp === '123456') {
      setStep(3);
    }
  };

  const resetPassword = () => {
    if (!newPassword.trim()) {
      showError('New password is required');
      return;
    }
    if (newPassword.length < 6) {
      showError('Password must be at least 6 characters');
      return;
    }
    if (!confirmPassword.trim()) {
      showError('Please confirm your password');
      return;
    }
    if (newPassword !== confirmPassword) {
      showError('Passwords do not match');
      return;
    }
    setStep(4);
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
          <CardTitle className="text-2xl">
            {step === 1 && "Reset Password"}
            {step === 2 && "Check Your Email"}
            {step === 3 && "New Password"}
            {step === 4 && "Password Reset"}
          </CardTitle>
          <p className="text-muted-foreground">
            {step === 1 && "Enter your email to receive a reset code"}
            {step === 2 && "Enter the verification code sent to your email"}
            {step === 3 && "Choose your new password"}
            {step === 4 && "Your password has been reset successfully"}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="demo@gofix.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="text-xs text-center text-muted-foreground mb-4">
                Demo: demo@gofix.com
              </div>
              <Button className="w-full gradient-primary" onClick={sendResetCode}>
                Send Reset Code
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit code sent to<br />
                  <span className="font-medium">{email}</span><br />
                  <span className="text-xs text-primary mt-2 block">Demo OTP: 123456</span>
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} onComplete={verifyCode}>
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
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input 
                    id="newPassword" 
                    type="password" 
                    placeholder="Enter new password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input 
                    id="confirmPassword" 
                    type="password" 
                    placeholder="Confirm new password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <Button className="w-full gradient-primary" onClick={resetPassword}>
                  Reset Password
                </Button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Your password has been successfully reset.
                </p>
              </div>
              <Button className="w-full gradient-primary" asChild>
                <Link to="/login">Back to Sign In</Link>
              </Button>
            </>
          )}

          {step < 4 && (
            <div className="text-center text-sm text-muted-foreground">
              Remember your password?{" "}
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

export default ForgotPassword;