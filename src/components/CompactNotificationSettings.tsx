
import React, { useState } from 'react';
import { Bell, Volume2, VolumeX, Smartphone } from 'lucide-react';

const CompactNotificationSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    messageNotifications: true,
    callNotifications: true,
    groupNotifications: true,
    sounds: true,
    vibration: true,
    preview: true,
    quietHours: false,
    priorityContacts: true
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const notificationOptions = [
    {
      key: 'messageNotifications',
      title: 'Message Notifications',
      description: 'Get notified for new messages',
      icon: Bell
    },
    {
      key: 'callNotifications',
      title: 'Call Notifications',
      description: 'Get notified for incoming calls',
      icon: Smartphone
    },
    {
      key: 'groupNotifications',
      title: 'Group Notifications',
      description: 'Get notified for group messages',
      icon: Bell
    },
    {
      key: 'sounds',
      title: 'Notification Sounds',
      description: 'Play sounds for notifications',
      icon: Volume2
    },
    {
      key: 'vibration',
      title: 'Vibration',
      description: 'Vibrate for notifications',
      icon: Smartphone
    },
    {
      key: 'preview',
      title: 'Message Preview',
      description: 'Show message content in notifications',
      icon: Bell
    },
    {
      key: 'quietHours',
      title: 'Quiet Hours',
      description: 'Mute notifications during night hours',
      icon: VolumeX
    },
    {
      key: 'priorityContacts',
      title: 'Priority Contacts',
      description: 'Always notify for important contacts',
      icon: Bell
    }
  ];

  return (
    <div className="p-3 space-y-3">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-orange-600" />
          <p className="text-sm text-orange-700">
            Manage your notification preferences below.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {notificationOptions.map((option) => {
          const IconComponent = option.icon;
          const isEnabled = settings[option.key as keyof typeof settings];
          
          return (
            <div
              key={option.key}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-7 h-7 ${isEnabled ? 'bg-blue-100' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-3.5 h-3.5 ${isEnabled ? 'text-blue-600' : 'text-gray-400'}`} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                  <p className="text-xs text-gray-600">{option.description}</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting(option.key as keyof typeof settings)}
                className={`w-9 h-5 rounded-full transition-colors ${
                  isEnabled ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                    isEnabled ? 'translate-x-4' : 'translate-x-0.5'
                  } mt-0.5`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CompactNotificationSettings;
