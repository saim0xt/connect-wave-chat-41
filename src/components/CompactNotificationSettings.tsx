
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
    <div className="p-4 space-y-4">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-orange-600" />
          <p className="text-sm text-orange-700">
            Manage your notification preferences below.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {notificationOptions.map((option) => {
          const IconComponent = option.icon;
          const isEnabled = settings[option.key as keyof typeof settings];
          
          return (
            <div
              key={option.key}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${isEnabled ? 'bg-blue-100' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-4 h-4 ${isEnabled ? 'text-blue-600' : 'text-gray-400'}`} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                  <p className="text-xs text-gray-600">{option.description}</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting(option.key as keyof typeof settings)}
                className={`w-10 h-6 rounded-full transition-colors ${
                  isEnabled ? 'bg-blue-500' : 'bg-gray-300'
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

      {/* Notification Schedule */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 text-sm mb-2">Quiet Hours</h4>
        <p className="text-xs text-blue-700 mb-3">Set a schedule for when notifications should be muted</p>
        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <label className="block text-xs font-medium text-blue-800 mb-1">From</label>
            <input 
              type="time" 
              defaultValue="22:00"
              className="w-full px-2 py-1 text-xs border border-blue-300 rounded"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-medium text-blue-800 mb-1">To</label>
            <input 
              type="time" 
              defaultValue="07:00"
              className="w-full px-2 py-1 text-xs border border-blue-300 rounded"
            />
          </div>
        </div>
      </div>

      {/* Additional content to test scrolling */}
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Notification History</h4>
          <p className="text-sm text-gray-600">View your recent notifications</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Custom Ringtones</h4>
          <p className="text-sm text-gray-600">Set custom sounds for different contacts</p>
        </div>
      </div>
    </div>
  );
};

export default CompactNotificationSettings;
