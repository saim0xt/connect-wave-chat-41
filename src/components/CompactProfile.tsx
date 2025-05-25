
import React, { useState } from 'react';
import { User, Settings, Camera, Edit, Bell, Shield } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import CompactBottomSheet from './CompactBottomSheet';
import CompactEditProfile from './CompactEditProfile';
import CompactNotificationSettings from './CompactNotificationSettings';
import CompactPrivacySettings from './CompactPrivacySettings';
import CompactAccountSettings from './CompactAccountSettings';
import CompactChangePhoto from './CompactChangePhoto';

const CompactProfile: React.FC = () => {
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  const profileActions = [
    {
      id: 'edit',
      icon: Edit,
      title: 'Edit Profile',
      description: 'Update your name and status',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'photo',
      icon: Camera,
      title: 'Change Photo',
      description: 'Update your profile picture',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'notifications',
      icon: Bell,
      title: 'Notifications',
      description: 'Manage notification settings',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'privacy',
      icon: Shield,
      title: 'Privacy',
      description: 'Control your privacy settings',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'settings',
      icon: Settings,
      title: 'Account Settings',
      description: 'Manage your account',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  ];

  const handleAction = (actionId: string) => {
    console.log(`Profile action: ${actionId}`);
    setActiveSheet(actionId);
  };

  const getSheetTitle = (sheetId: string) => {
    const action = profileActions.find(a => a.id === sheetId);
    return action?.title || '';
  };

  const getSheetHeight = (sheetId: string) => {
    switch (sheetId) {
      case 'edit':
        return 'md';
      case 'photo':
        return 'md';
      case 'notifications':
        return 'lg';
      case 'privacy':
        return 'md';
      case 'settings':
        return 'md';
      default:
        return 'md';
    }
  };

  const renderSheetContent = (sheetId: string) => {
    switch (sheetId) {
      case 'edit':
        return <CompactEditProfile />;
      case 'photo':
        return <CompactChangePhoto />;
      case 'notifications':
        return <CompactNotificationSettings />;
      case 'privacy':
        return <CompactPrivacySettings />;
      case 'settings':
        return <CompactAccountSettings />;
      default:
        return null;
    }
  };

  return (
    <>
      <ScrollArea className="h-full">
        <div className="p-4">
          {/* Profile Header */}
          <div className="flex items-center space-x-4 mb-6 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">John Doe</h3>
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-xs text-gray-500">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            {profileActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => handleAction(action.id)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className={`w-8 h-8 ${action.bgColor} rounded-full flex items-center justify-center`}>
                    <IconComponent className={`w-4 h-4 ${action.color}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-medium text-gray-900 text-sm">{action.title}</h4>
                    <p className="text-xs text-gray-600">{action.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollArea>

      {/* Individual Action Sheets */}
      <CompactBottomSheet
        isOpen={activeSheet !== null}
        onClose={() => setActiveSheet(null)}
        title={getSheetTitle(activeSheet || '')}
        height={getSheetHeight(activeSheet || '')}
      >
        {activeSheet && renderSheetContent(activeSheet)}
      </CompactBottomSheet>
    </>
  );
};

export default CompactProfile;
