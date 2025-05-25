
import React, { useState } from 'react';
import { User, Settings, Camera, Edit, Bell, Shield } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import CompactBottomSheet from './CompactBottomSheet';
import CompactEditProfile from './CompactEditProfile';
import CompactNotificationSettings from './CompactNotificationSettings';
import CompactPrivacySettings from './CompactPrivacySettings';
import CompactAccountSettings from './CompactAccountSettings';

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
    
    if (actionId === 'photo') {
      // TODO: Handle photo upload
      return;
    }
    
    setActiveSheet(actionId);
  };

  const getSheetTitle = (sheetId: string) => {
    const action = profileActions.find(a => a.id === sheetId);
    return action?.title || '';
  };

  const renderSheetContent = (sheetId: string) => {
    switch (sheetId) {
      case 'edit':
        return <CompactEditProfile />;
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
      <div className="flex flex-col h-full max-h-[80vh]">
        {/* Fixed Header */}
        <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="flex items-center space-x-4 p-3 bg-white/50 backdrop-blur-sm rounded-lg">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">John Doe</h3>
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-xs text-gray-500">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>

        {/* Scrollable Actions */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {profileActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => handleAction(action.id)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                >
                  <div className={`w-8 h-8 ${action.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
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
        </ScrollArea>
      </div>

      {/* Individual Action Sheets */}
      <CompactBottomSheet
        isOpen={activeSheet !== null}
        onClose={() => setActiveSheet(null)}
        title={getSheetTitle(activeSheet || '')}
        height="lg"
      >
        {activeSheet && renderSheetContent(activeSheet)}
      </CompactBottomSheet>
    </>
  );
};

export default CompactProfile;
