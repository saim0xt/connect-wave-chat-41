
import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, Globe } from 'lucide-react';

const CompactPrivacySettings: React.FC = () => {
  const [settings, setSettings] = useState({
    lastSeen: 'everyone',
    profilePhoto: 'contacts',
    about: 'everyone',
    status: 'contacts',
    readReceipts: true,
    onlineStatus: true
  });

  const privacyOptions = [
    {
      key: 'lastSeen',
      title: 'Last Seen',
      description: 'Who can see when you were last online',
      icon: Eye,
      options: ['everyone', 'contacts', 'nobody']
    },
    {
      key: 'profilePhoto',
      title: 'Profile Photo',
      description: 'Who can see your profile photo',
      icon: Eye,
      options: ['everyone', 'contacts', 'nobody']
    },
    {
      key: 'about',
      title: 'About',
      description: 'Who can see your about information',
      icon: Eye,
      options: ['everyone', 'contacts', 'nobody']
    },
    {
      key: 'status',
      title: 'Status',
      description: 'Who can see your status updates',
      icon: Eye,
      options: ['everyone', 'contacts', 'nobody']
    }
  ];

  const toggleOptions = [
    {
      key: 'readReceipts',
      title: 'Read Receipts',
      description: 'Show when you have read messages',
      icon: Eye
    },
    {
      key: 'onlineStatus',
      title: 'Online Status',
      description: 'Show when you are online',
      icon: Globe
    }
  ];

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-4 space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-purple-600" />
          <p className="text-sm text-purple-700">
            Control who can see your information and activity.
          </p>
        </div>
      </div>

      {/* Privacy Options */}
      <div className="space-y-3">
        {privacyOptions.map((option) => {
          const IconComponent = option.icon;
          
          return (
            <div key={option.key} className="space-y-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <IconComponent className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                  <p className="text-xs text-gray-600">{option.description}</p>
                </div>
              </div>
              <div className="flex space-x-2 ml-11">
                {option.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateSetting(option.key, opt)}
                    className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                      settings[option.key as keyof typeof settings] === opt
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Toggle Options */}
      <div className="space-y-3 pt-4 border-t">
        {toggleOptions.map((option) => {
          const IconComponent = option.icon;
          const isEnabled = settings[option.key as keyof typeof settings] as boolean;
          
          return (
            <div
              key={option.key}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${isEnabled ? 'bg-purple-100' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-4 h-4 ${isEnabled ? 'text-purple-600' : 'text-gray-400'}`} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                  <p className="text-xs text-gray-600">{option.description}</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting(option.key as keyof typeof settings)}
                className={`w-10 h-6 rounded-full transition-colors ${
                  isEnabled ? 'bg-purple-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    isEnabled ? 'translate-x-5' : 'translate-x-1'
                  } mt-1`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Additional content to test scrolling */}
      <div className="space-y-3">
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Blocked Contacts</h4>
          <p className="text-xs text-gray-600">Manage blocked users</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Security Settings</h4>
          <p className="text-xs text-gray-600">Two-factor authentication</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Data Usage</h4>
          <p className="text-xs text-gray-600">Manage data and storage</p>
        </div>
      </div>
    </div>
  );
};

export default CompactPrivacySettings;
