
import React from 'react';
import { MessageSquare, Zap, Users, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthScreen } from './AuthContainer';

interface WelcomeScreenProps {
  onScreenChange: (screen: AuthScreen) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onScreenChange }) => {
  return (
    <div className="text-center animate-fade-in">
      {/* App Logo and Branding */}
      <div className="mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
          ConnectWave
        </h1>
        <p className="text-gray-600 text-lg">Stay connected, anywhere, anytime</p>
      </div>

      {/* Features */}
      <div className="mb-8 space-y-4">
        <div className="flex items-center justify-center space-x-3 text-gray-700">
          <MessageSquare className="w-5 h-5 text-blue-500" />
          <span className="text-sm">Instant messaging & voice calls</span>
        </div>
        <div className="flex items-center justify-center space-x-3 text-gray-700">
          <Users className="w-5 h-5 text-purple-500" />
          <span className="text-sm">Group chats & communities</span>
        </div>
        <div className="flex items-center justify-center space-x-3 text-gray-700">
          <Shield className="w-5 h-5 text-green-500" />
          <span className="text-sm">End-to-end encryption</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          onClick={() => onScreenChange('register')}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Get Started
        </Button>
        
        <Button
          variant="outline"
          onClick={() => onScreenChange('login')}
          className="w-full border-2 border-gray-200 hover:border-purple-300 text-gray-700 hover:text-purple-700 font-semibold py-3 rounded-xl transition-all duration-300"
        >
          I already have an account
        </Button>
      </div>

      {/* Footer */}
      <div className="mt-8 text-xs text-gray-500">
        By continuing, you agree to our{' '}
        <button className="text-purple-600 hover:underline">Terms of Service</button>
        {' '}and{' '}
        <button className="text-purple-600 hover:underline">Privacy Policy</button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
