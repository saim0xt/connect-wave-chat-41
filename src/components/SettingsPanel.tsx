
import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Lock, 
  Image, 
  HardDrive, 
  Users, 
  Heart,
  Shield,
  Moon,
  Volume
} from 'lucide-react';

const SettingsPanel = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const settingsCategories = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile', description: 'Name, about, phone number' },
        { icon: Shield, label: 'Privacy', description: 'Block contacts, last seen' },
        { icon: Lock, label: 'Security', description: 'Two-step verification' },
      ]
    },
    {
      title: 'Chats',
      items: [
        { icon: Image, label: 'Chat Wallpaper', description: 'Customize your chat background' },
        { icon: Moon, label: 'Dark Mode', description: 'Switch to dark theme', toggle: true, value: darkMode, onChange: setDarkMode },
        { icon: HardDrive, label: 'Storage', description: 'Manage local storage' },
      ]
    },
    {
      title: 'Notifications',
      items: [
        { icon: Bell, label: 'Message Notifications', description: 'Sound, vibration, popup', toggle: true, value: notifications, onChange: setNotifications },
        { icon: Volume, label: 'Call Notifications', description: 'Ringtone and vibration' },
        { icon: Users, label: 'Group Notifications', description: 'Group message settings' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: Heart, label: 'Help & Feedback', description: 'FAQ, contact us, privacy policy' },
      ]
    }
  ];

  return (
    <div className="h-full bg-white overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-white/80 mt-1">Customize your experience</p>
      </div>

      {/* Settings List */}
      <div className="p-4 space-y-6">
        {settingsCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              {category.title}
            </h2>
            
            <div className="space-y-2">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900">{item.label}</h3>
                    <p className="text-sm text-gray-600 truncate">{item.description}</p>
                  </div>
                  
                  {item.toggle && (
                    <button
                      onClick={() => item.onChange(!item.value)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.value ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.value ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App Info */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 text-center">
          <h3 className="font-medium text-gray-900 mb-2">ConnectWave</h3>
          <p className="text-sm text-gray-600">Version 1.0.0</p>
          <p className="text-xs text-gray-500 mt-1">Built with ❤️ by Lovable</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
