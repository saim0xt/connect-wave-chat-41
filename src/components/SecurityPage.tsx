
import React, { useState } from 'react';
import { ArrowLeft, Shield, Lock, Key, Smartphone, Eye, AlertTriangle, CheckCircle, Clock, Fingerprint } from 'lucide-react';

interface SecurityPageProps {
  onBack: () => void;
}

const SecurityPage: React.FC<SecurityPageProps> = ({ onBack }) => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [showSecurityCode, setShowSecurityCode] = useState(false);
  const [linkedDevices] = useState([
    { id: 1, name: 'iPhone 14 Pro', lastActive: '2 minutes ago', current: true },
    { id: 2, name: 'MacBook Pro', lastActive: '1 hour ago', current: false },
    { id: 3, name: 'iPad Air', lastActive: '3 days ago', current: false }
  ]);

  const securityCode = "12345-67890-ABCDE-FGHIJ-98765";

  return (
    <div className="h-full bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 animate-pulse"></div>
        <div className="relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-white/90 hover:text-white mb-4 transition-all duration-300 hover:scale-105 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-medium">Back to Settings</span>
          </button>
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Shield className="w-8 h-8 mr-3" />
              Security
            </h1>
            <p className="text-white/90 text-lg">Protect your account with advanced security features</p>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-300"></div>
      </div>

      {/* Security Settings */}
      <div className="p-6 space-y-8">
        {/* Account Security */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Lock className="w-6 h-6 text-green-600 mr-2" />
            Account Security
          </h2>

          {/* Two-Factor Authentication */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  twoFactorEnabled ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                }`}>
                  <Key className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Two-Step Verification</h3>
                  <p className="text-gray-600 text-sm">Add extra security to your account</p>
                </div>
              </div>
              <button 
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  twoFactorEnabled ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`} 
                />
              </button>
            </div>
            {twoFactorEnabled && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 animate-fade-in">
                <div className="flex items-center space-x-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Two-step verification is enabled</span>
                </div>
                <p className="text-green-600 text-sm mt-2">Your account is protected with an additional security layer</p>
              </div>
            )}
          </div>

          {/* Biometric Authentication */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  biometricEnabled ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                }`}>
                  <Fingerprint className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Biometric Lock</h3>
                  <p className="text-gray-600 text-sm">Use fingerprint or face recognition to unlock</p>
                </div>
              </div>
              <button 
                onClick={() => setBiometricEnabled(!biometricEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  biometricEnabled ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    biometricEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`} 
                />
              </button>
            </div>
          </div>
        </div>

        {/* Encryption */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Shield className="w-6 h-6 text-purple-600 mr-2" />
            Encryption
          </h2>

          {/* End-to-End Encryption Status */}
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-100 animate-fade-in">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  End-to-End Encryption
                  <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
                </h3>
                <p className="text-gray-600 text-sm">Your messages are secured with end-to-end encryption</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-purple-200">
              <p className="text-purple-700 text-sm leading-relaxed">
                🔒 All your personal messages, calls, photos, and videos are protected with end-to-end encryption. 
                This means only you and the person you're communicating with can read or listen to them, and nobody in between, not even ConnectWave.
              </p>
            </div>
          </div>

          {/* Security Code */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Security Code</h3>
                <p className="text-gray-600 text-sm">Verify the security of your conversations</p>
              </div>
            </div>
            <button 
              onClick={() => setShowSecurityCode(!showSecurityCode)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              {showSecurityCode ? 'Hide Security Code' : 'Show Security Code'}
            </button>
            {showSecurityCode && (
              <div className="mt-4 bg-gray-50 rounded-xl p-4 animate-fade-in">
                <p className="text-sm text-gray-600 mb-2">Your Security Code:</p>
                <div className="bg-white border border-gray-200 rounded-lg p-3 font-mono text-sm text-gray-800 select-all">
                  {securityCode}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Compare this code with your contacts to verify end-to-end encryption
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Device Management */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Smartphone className="w-6 h-6 text-blue-600 mr-2" />
            Linked Devices
          </h2>

          <div className="space-y-4">
            {linkedDevices.map((device, index) => (
              <div key={device.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      device.current ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-gray-400 to-gray-500'
                    }`}>
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        {device.name}
                        {device.current && (
                          <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            Current
                          </span>
                        )}
                      </h3>
                      <p className="text-gray-600 text-sm flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Last active: {device.lastActive}
                      </p>
                    </div>
                  </div>
                  {!device.current && (
                    <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200 font-medium">
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Alerts */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-100 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-6 h-6 text-yellow-600 mr-2" />
            Security Recommendations
          </h3>
          <div className="space-y-3">
            {[
              "Enable two-step verification for maximum security",
              "Regularly review your linked devices",
              "Don't share your security codes with anyone",
              "Log out from devices you no longer use",
              "Keep your app updated to the latest version"
            ].map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-yellow-100 hover:shadow-md transition-shadow duration-300">
                <div className="w-2 h-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mt-2 animate-pulse"></div>
                <span className="text-gray-700 text-sm font-medium leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;
