
import React from 'react';
import { Settings, Shield, Trash2, Download, AlertTriangle } from 'lucide-react';

const CompactAccountSettings: React.FC = () => {
  const handleAction = (action: string) => {
    console.log(`Account action: ${action}`);
    // TODO: Implement specific account actions
  };

  const accountActions = [
    {
      id: 'backup',
      title: 'Backup & Restore',
      description: 'Backup your chat history',
      icon: Download,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Two-factor authentication',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'data',
      title: 'Data Usage',
      description: 'Manage data and storage',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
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
    <div className="p-4 space-y-4">
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Settings className="w-4 h-4 text-gray-600" />
          <p className="text-sm text-gray-700">
            Manage your account settings and preferences.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {accountActions.map((action) => {
          const IconComponent = action.icon;
          
          return (
            <button
              key={action.id}
              onClick={() => handleAction(action.id)}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
            >
              <div className={`w-8 h-8 ${action.bgColor} rounded-full flex items-center justify-center`}>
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

      {/* Additional content to test scrolling */}
      <div className="space-y-3">
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Account Information</h4>
          <p className="text-xs text-gray-600">View your account details</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Subscription</h4>
          <p className="text-xs text-gray-600">Manage your premium subscription</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Connected Devices</h4>
          <p className="text-xs text-gray-600">See all devices using your account</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="font-medium text-gray-900 text-sm mb-1">Export Data</h4>
          <p className="text-xs text-gray-600">Download all your data</p>
        </div>
      </div>
    </div>
  );
};

export default CompactAccountSettings;
