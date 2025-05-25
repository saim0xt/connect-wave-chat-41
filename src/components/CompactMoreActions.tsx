
import React, { useState } from 'react';
import { Users, Radio, Share, Megaphone, UserPlus, Settings, Archive, Star, Calendar, QrCode } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import CompactBottomSheet from './CompactBottomSheet';
import CompactCreateGroup from './CompactCreateGroup';
import CompactNewBroadcast from './CompactNewBroadcast';
import CompactInviteFriends from './CompactInviteFriends';
import CompactCreateChannel from './CompactCreateChannel';
import CompactStarredMessages from './CompactStarredMessages';
import CompactArchivedChats from './CompactArchivedChats';
import CompactAppSettings from './CompactAppSettings';
import CompactAdminPowers from './CompactAdminPowers';
import CompactGroupEventScheduler from './CompactGroupEventScheduler';
import CompactGroupInviteManager from './CompactGroupInviteManager';

const CompactMoreActions: React.FC = () => {
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  const actions = [
    {
      id: 'group',
      icon: Users,
      title: 'Create Group',
      description: 'Start a group chat',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'broadcast',
      icon: Megaphone,
      title: 'New Broadcast',
      description: 'Send to multiple contacts',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'invite',
      icon: UserPlus,
      title: 'Invite Friends',
      description: 'Share the app',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'channel',
      icon: Radio,
      title: 'Create Channel',
      description: 'Public broadcast channel',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'event',
      icon: Calendar,
      title: 'Schedule Event',
      description: 'Create group event',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'group-invite',
      icon: QrCode,
      title: 'Group Invite',
      description: 'Share invite link',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'starred',
      icon: Star,
      title: 'Starred Messages',
      description: 'View your starred messages',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'archived',
      icon: Archive,
      title: 'Archived Chats',
      description: 'View archived conversations',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      id: 'settings',
      icon: Settings,
      title: 'Settings',
      description: 'App preferences',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  ];

  const handleAction = (actionId: string) => {
    console.log(`Action triggered: ${actionId}`);
    setActiveSheet(actionId);
  };

  const getSheetTitle = (sheetId: string) => {
    const action = actions.find(a => a.id === sheetId);
    return action?.title || '';
  };

  const getSheetHeight = (sheetId: string) => {
    switch (sheetId) {
      case 'group':
      case 'broadcast':
      case 'settings':
      case 'event':
      case 'group-invite':
        return 'xl';
      case 'channel':
      case 'starred':
      case 'archived':
        return 'lg';
      case 'invite':
        return 'md';
      default:
        return 'lg';
    }
  };

  const renderSheetContent = (sheetId: string) => {
    switch (sheetId) {
      case 'group':
        return <CompactCreateGroup />;
      case 'broadcast':
        return <CompactNewBroadcast />;
      case 'invite':
        return <CompactInviteFriends />;
      case 'channel':
        return <CompactCreateChannel />;
      case 'event':
        return (
          <CompactGroupEventScheduler
            isOpen={true}
            onClose={() => setActiveSheet(null)}
            groupName="Current Group"
            onCreateEvent={(event) => {
              console.log('Event created:', event);
              setActiveSheet(null);
            }}
          />
        );
      case 'group-invite':
        return (
          <CompactGroupInviteManager
            isOpen={true}
            onClose={() => setActiveSheet(null)}
            groupName="Current Group"
            groupId="group123"
          />
        );
      case 'starred':
        return <CompactStarredMessages />;
      case 'archived':
        return <CompactArchivedChats />;
      case 'settings':
        return <CompactAppSettings />;
      case 'admin':
        return (
          <CompactAdminPowers
            isOpen={true}
            onClose={() => setActiveSheet(null)}
            groupName="Current Group"
            participants={['Alice', 'Bob', 'Carol']}
            currentUserRole="admin"
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <ScrollArea className="h-full">
        <div className="p-4">
          <div className="grid grid-cols-2 gap-3">
            {actions.map((action) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => handleAction(action.id)}
                  className="flex flex-col items-center space-y-2 p-3 bg-white hover:bg-gray-50 rounded-xl border border-gray-100 transition-all duration-200 hover:shadow-sm min-h-[100px]"
                >
                  <div className={`w-8 h-8 ${action.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className={`w-4 h-4 ${action.color}`} />
                  </div>
                  <div className="text-center flex-1 flex flex-col justify-center">
                    <h4 className="font-medium text-gray-900 text-xs leading-tight">{action.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-tight">{action.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollArea>

      {/* Individual Action Sheets - Only show for non-dialog actions */}
      {activeSheet && !['event', 'group-invite', 'admin'].includes(activeSheet) && (
        <CompactBottomSheet
          isOpen={true}
          onClose={() => setActiveSheet(null)}
          title={getSheetTitle(activeSheet)}
          height={getSheetHeight(activeSheet)}
        >
          {renderSheetContent(activeSheet)}
        </CompactBottomSheet>
      )}

      {/* Direct Dialog Components */}
      {activeSheet === 'event' && renderSheetContent(activeSheet)}
      {activeSheet === 'group-invite' && renderSheetContent(activeSheet)}
    </>
  );
};

export default CompactMoreActions;
