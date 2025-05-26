
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import VerificationScreen from './VerificationScreen';
import WelcomeScreen from './WelcomeScreen';

export type AuthScreen = 'welcome' | 'login' | 'register' | 'forgot-password' | 'verification';

interface AuthContainerProps {
  onAuthComplete: () => void;
}

const AuthContainer: React.FC<AuthContainerProps> = ({ onAuthComplete }) => {
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>('welcome');
  const [userEmail, setUserEmail] = useState('');

  const handleScreenChange = (screen: AuthScreen, email?: string) => {
    setCurrentScreen(screen);
    if (email) setUserEmail(email);
  };

  const handleBack = () => {
    switch (currentScreen) {
      case 'login':
      case 'register':
        setCurrentScreen('welcome');
        break;
      case 'forgot-password':
        setCurrentScreen('login');
        break;
      case 'verification':
        setCurrentScreen('register');
        break;
      default:
        setCurrentScreen('welcome');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onScreenChange={handleScreenChange} />;
      case 'login':
        return <LoginScreen onScreenChange={handleScreenChange} onAuthComplete={onAuthComplete} />;
      case 'register':
        return <RegisterScreen onScreenChange={handleScreenChange} />;
      case 'forgot-password':
        return <ForgotPasswordScreen onScreenChange={handleScreenChange} />;
      case 'verification':
        return <VerificationScreen email={userEmail} onScreenChange={handleScreenChange} onAuthComplete={onAuthComplete} />;
      default:
        return <WelcomeScreen onScreenChange={handleScreenChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header with back button */}
        {currentScreen !== 'welcome' && (
          <div className="mb-6">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Back</span>
            </button>
          </div>
        )}

        {/* Main content area */}
        <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;
