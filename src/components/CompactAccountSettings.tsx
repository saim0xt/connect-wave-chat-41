
import React from 'react';
import { Settings, Shield, Trash2, Download, AlertTriangle, Bell, Lock, Palette, Globe } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";

const CompactAccountSettings: React.FC = () => {
  const handleAction = (action: string) => {
    console.log(`Account action: ${action}`);
    // TODO: Implement specific account actions
  };

  const accountActions = [
    {
      id: 'notifications',
      title: 'Notification Settings',
      description: 'Manage alerts and sounds',
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'privacy',
      title: 'Privacy Settings',
      description: 'Control who can see your info',
      icon: Lock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'theme',
      title: 'Theme & Appearance',
      description: 'Customize the app look',
      icon: Palette,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50'
    },
    {
      id: 'language',
      title: 'Language & Region',
      description: 'Change app language',
      icon: Globe,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      id: 'backup',
      title: 'Backup & Restore',
      description: 'Backup your chat history',
      icon: Download,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Two-factor authentication',
      icon: Shield,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      id: 'data',
      title: 'Data Usage',
      description: 'Manage data and storage',
      icon: Settings,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50'
    },
    {
      id: 'deactivate',
      title: 'Deactivate Account',
      description: 'Temporarily disable your account',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'delete',
      title: 'Delete Account',
      description: 'Permanently delete your account',
      icon: Trash2,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  return (
    <div className="flex flex-col h-full max-h-[80vh]">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Settings className="w-4 h-4 text-gray-600" />
            <p className="text-sm text-gray-700">
              Manage your account settings and preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {accountActions.map((action) => {
            const IconComponent = action.icon;
            
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left group"
              >
                <div className={`w-8 h-8 ${action.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className={`w-4 h-4 ${action.color}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">{action.title}</h4>
                  <p className="text-xs text-gray-600">{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

export default CompactAccountSettings;
