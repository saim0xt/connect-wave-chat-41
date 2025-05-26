
import React, { useState, useEffect } from 'react';
import { Mail, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { useToast } from '@/hooks/use-toast';
import { AuthScreen } from './AuthContainer';

interface VerificationScreenProps {
  email: string;
  onScreenChange: (screen: AuthScreen) => void;
  onAuthComplete: () => void;
}

const VerificationScreen: React.FC<VerificationScreenProps> = ({ 
  email, 
  onScreenChange, 
  onAuthComplete 
}) => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const { toast } = useToast();

  // Countdown timer for resend
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast({
        title: "Invalid code",
        description: "Please enter the complete 6-digit verification code.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock verification - accept 123456 as valid code
    if (otp === '123456') {
      toast({
        title: "Email verified!",
        description: "Your account has been successfully created.",
      });
      onAuthComplete();
    } else {
      toast({
        title: "Invalid verification code",
        description: "The code you entered is incorrect. Use 123456 for demo.",
        variant: "destructive"
      });
    }
    
    setIsLoading(false);
  };

  const handleResend = async () => {
    setIsResending(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Code resent!",
      description: "A new verification code has been sent to your email.",
    });
    
    setIsResending(false);
    setTimeLeft(60);
    setCanResend(false);
    setOtp('');
  };

  // Auto-verify when OTP is complete
  useEffect(() => {
    if (otp.length === 6) {
      handleVerify();
    }
  }, [otp]);

  return (
    <div className="text-center animate-fade-in">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Mail className="w-8 h-8 text-blue-600" />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify your email</h2>
      <p className="text-gray-600 mb-8">
        We've sent a 6-digit code to{' '}
        <span className="font-medium text-gray-900">{email}</span>
      </p>

      {/* OTP Input */}
      <div className="mb-6">
        <InputOTP
          maxLength={6}
          value={otp}
          onChange={setOtp}
          className="justify-center"
        >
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

      {/* Demo Code Hint */}
      <div className="mb-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Demo:</strong> Use code <span className="font-mono">123456</span>
        </p>
      </div>

      {/* Verify Button */}
      <Button
        onClick={handleVerify}
        disabled={isLoading || otp.length !== 6}
        className="w-full mb-6 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:transform-none disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Verifying...
          </>
        ) : (
          'Verify Email'
        )}
      </Button>

      {/* Resend Section */}
      <div className="space-y-3">
        <p className="text-sm text-gray-600">
          Didn't receive the code?
        </p>
        
        {canResend ? (
          <Button
            variant="outline"
            onClick={handleResend}
            disabled={isResending}
            className="text-purple-600 border-purple-200 hover:bg-purple-50"
          >
            {isResending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Resending...
              </>
            ) : (
              'Resend Code'
            )}
          </Button>
        ) : (
          <p className="text-sm text-gray-500">
            Resend code in {timeLeft}s
          </p>
        )}
      </div>

      {/* Back Link */}
      <div className="mt-8">
        <button
          onClick={() => onScreenChange('register')}
          className="text-sm text-gray-600 hover:text-gray-800 underline"
        >
          Use different email address
        </button>
      </div>
    </div>
  );
};

export default VerificationScreen;
