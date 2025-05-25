
import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Users, Clock, MessageCircle, Phone, User, Shield, Lock, Globe } from 'lucide-react';

interface PrivacyPageProps {
  onBack: () => void;
}

const PrivacyPage: React.FC<PrivacyPageProps> = ({ onBack }) => {
  const [settings, setSettings] = useState({
    lastSeen: 'everyone',
    profilePhoto: 'everyone',
    about: 'everyone',
    status: 'contacts',
    readReceipts: true,
    groups: 'everyone',
    liveLocation: 'contacts',
    calls: 'everyone',
    blockedContacts: []
  });

  const privacyOptions = [
    { value: 'everyone', label: 'Everyone' },
    { value: 'contacts', label: 'My Contacts' },
    { value: 'nobody', label: 'Nobody' }
  ];

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const PrivacySetting = ({ icon: Icon, title, description, settingKey, options = privacyOptions }: any) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{description}</p>
          <div className="space-y-2">
            {options.map((option: any) => (
              <label key={option.value} className="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="radio"
                  name={settingKey}
                  value={option.value}
                  checked={settings[settingKey as keyof typeof settings] === option.value}
                  onChange={(e) => updateSetting(settingKey, e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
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
              Privacy
            </h1>
            <p className="text-white/90 text-lg">Control who can see your information and contact you</p>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-300"></div>
      </div>

      {/* Privacy Settings */}
      <div className="p-6 space-y-6">
        {/* Who can see my personal info */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Eye className="w-6 h-6 text-blue-600 mr-2" />
            Who can see my personal info
          </h2>

          <PrivacySetting
            icon={Clock}
            title="Last Seen & Online"
            description="Control who can see when you were last online"
            settingKey="lastSeen"
          />

          <PrivacySetting
            icon={User}
            title="Profile Photo"
            description="Control who can see your profile picture"
            settingKey="profilePhoto"
          />

          <PrivacySetting
            icon={MessageCircle}
            title="About"
            description="Control who can see your about information"
            settingKey="about"
          />

          <PrivacySetting
            icon={Globe}
            title="Status"
            description="Control who can see your status updates"
            settingKey="status"
          />
        </div>

        {/* Who can contact me */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Phone className="w-6 h-6 text-green-600 mr-2" />
            Who can contact me
          </h2>

          <PrivacySetting
            icon={Users}
            title="Groups"
            description="Control who can add you to groups"
            settingKey="groups"
          />

          <PrivacySetting
            icon={Phone}
            title="Calls"
            description="Control who can call you"
            settingKey="calls"
          />
        </div>

        {/* Message Features */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <MessageCircle className="w-6 h-6 text-purple-600 mr-2" />
            Message Features
          </h2>

          {/* Read Receipts Toggle */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <EyeOff className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Read Receipts</h3>
                  <p className="text-gray-600 text-sm">Show blue checkmarks when you read messages</p>
                </div>
              </div>
              <button 
                onClick={() => updateSetting('readReceipts', !settings.readReceipts)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.readReceipts ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.readReceipts ? 'translate-x-6' : 'translate-x-1'
                  }`} 
                />
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Privacy */}
        <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border border-red-100 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Lock className="w-6 h-6 text-red-600 mr-2" />
            Advanced Privacy
          </h3>
          <div className="space-y-4">
            <button className="w-full bg-white border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl font-semibold hover:bg-red-50 hover:border-red-300 transition-all duration-300 hover:scale-105 shadow-md">
              🚫 Blocked Contacts ({settings.blockedContacts.length})
            </button>
            <button className="w-full bg-white border-2 border-orange-200 text-orange-700 px-6 py-4 rounded-xl font-semibold hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 hover:scale-105 shadow-md">
              📍 Live Location Sharing
            </button>
            <button className="w-full bg-white border-2 border-purple-200 text-purple-700 px-6 py-4 rounded-xl font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 hover:scale-105 shadow-md">
              ⏰ Disappearing Messages
            </button>
          </div>
        </div>

        {/* Privacy Tips */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-3">💡</span>
            Privacy Tips
          </h3>
          <div className="space-y-3">
            {[
              "Use 'My Contacts' for better privacy while staying connected",
              "Turn off read receipts if you want to read messages privately",
              "Regularly review your blocked contacts list",
              "Consider who can add you to groups to avoid spam"
            ].map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-2 animate-pulse"></div>
                <span className="text-gray-700 text-sm font-medium leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
