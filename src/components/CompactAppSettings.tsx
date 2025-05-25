
import React, { useState } from 'react';
import { 
  Settings, 
  Palette, 
  Globe, 
  Shield, 
  Bell, 
  Database, 
  Download, 
  Upload,
  Moon,
  Sun,
  Volume2,
  Smartphone,
  Wifi,
  Battery
} from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const CompactAppSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    autoDownload: true,
    lowDataMode: false,
    hapticFeedback: true,
    soundEffects: true
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAction = (action: string) => {
    console.log(`App settings action: ${action}`);
    // TODO: Implement specific settings actions
  };

  const generalSettings = [
    {
      id: 'language',
      title: 'Language',
      description: 'Change app language',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      value: 'English'
    },
    {
      id: 'theme',
      title: 'Theme',
      description: 'App appearance',
      icon: Palette,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      value: 'System Default'
    },
    {
      id: 'storage',
      title: 'Storage Usage',
      description: 'Manage app storage',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      value: '2.4 GB'
    }
  ];

  const dataSettings = [
    {
      id: 'backup',
      title: 'Chat Backup',
      description: 'Backup to cloud storage',
      icon: Upload,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'restore',
      title: 'Restore Chats',
      description: 'Restore from backup',
      icon: Download,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    }
  ];

  const toggleSettings = [
    {
      key: 'darkMode',
      title: 'Dark Mode',
      description: 'Use dark theme',
      icon: settings.darkMode ? Moon : Sun
    },
    {
      key: 'autoDownload',
      title: 'Auto-download Media',
      description: 'Download photos and videos automatically',
      icon: Download
    },
    {
      key: 'lowDataMode',
      title: 'Low Data Mode',
      description: 'Reduce data usage',
      icon: Wifi
    },
    {
      key: 'hapticFeedback',
      title: 'Haptic Feedback',
      description: 'Vibrate on interactions',
      icon: Smartphone
    },
    {
      key: 'soundEffects',
      title: 'Sound Effects',
      description: 'Play UI sounds',
      icon: Volume2
    }
  ];

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-6">
        {/* General Settings */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">General</h3>
          <div className="space-y-2">
            {generalSettings.map((setting) => {
              const IconComponent = setting.icon;
              
              return (
                <button
                  key={setting.id}
                  onClick={() => handleAction(setting.id)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                >
                  <div className={`w-8 h-8 ${setting.bgColor} rounded-full flex items-center justify-center`}>
                    <IconComponent className={`w-4 h-4 ${setting.color}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{setting.title}</h4>
                    <p className="text-xs text-gray-600">{setting.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{setting.value}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Data & Storage */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Data & Storage</h3>
          <div className="space-y-2">
            {dataSettings.map((setting) => {
              const IconComponent = setting.icon;
              
              return (
                <button
                  key={setting.id}
                  onClick={() => handleAction(setting.id)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                >
                  <div className={`w-8 h-8 ${setting.bgColor} rounded-full flex items-center justify-center`}>
                    <IconComponent className={`w-4 h-4 ${setting.color}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{setting.title}</h4>
                    <p className="text-xs text-gray-600">{setting.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggle Settings */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Preferences</h3>
          <div className="space-y-3">
            {toggleSettings.map((setting) => {
              const IconComponent = setting.icon;
              const isEnabled = settings[setting.key as keyof typeof settings];
              
              return (
                <div
                  key={setting.key}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${isEnabled ? 'bg-blue-100' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                      <IconComponent className={`w-4 h-4 ${isEnabled ? 'text-blue-600' : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{setting.title}</h4>
                      <p className="text-xs text-gray-600">{setting.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSetting(setting.key as keyof typeof settings)}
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
        </div>

        {/* App Info */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Settings className="w-4 h-4 text-gray-600" />
            <h4 className="font-medium text-gray-900 text-sm">App Information</h4>
          </div>
          <div className="space-y-1 text-xs text-gray-600">
            <p>Version: 2.1.0</p>
            <p>Build: 1024</p>
            <p>Last updated: December 2024</p>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default CompactAppSettings;
