
import React, { useState } from 'react';
import { Shield, Users, Settings, Crown, Clock, Ban, Trash2, Volume2, VolumeX, MessageSquare, Edit3, UserX, UserPlus } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface AdminAction {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  requiresConfirmation?: boolean;
}

interface CompactAdminPowersProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  participants: string[];
  currentUserRole: 'owner' | 'admin' | 'member';
}

const CompactAdminPowers: React.FC<CompactAdminPowersProps> = ({
  isOpen,
  onClose,
  groupName,
  participants,
  currentUserRole
}) => {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedParticipant, setSelectedParticipant] = useState<string>('');

  const adminActions: AdminAction[] = [
    {
      id: 'add_participant',
      icon: UserPlus,
      title: 'Add Members',
      description: 'Invite new participants',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'remove_participant',
      icon: UserX,
      title: 'Remove Members',
      description: 'Remove participants from group',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      requiresConfirmation: true
    },
    {
      id: 'promote_admin',
      icon: Crown,
      title: 'Promote to Admin',
      description: 'Grant admin privileges',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'temp_admin',
      icon: Clock,
      title: 'Temporary Admin',
      description: 'Time-limited admin role',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'mute_participant',
      icon: VolumeX,
      title: 'Mute Member',
      description: 'Restrict messaging temporarily',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'delete_messages',
      icon: Trash2,
      title: 'Delete Messages',
      description: 'Remove inappropriate content',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 'edit_group_info',
      icon: Edit3,
      title: 'Edit Group Info',
      description: 'Change name, description, photo',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'group_settings',
      icon: Settings,
      title: 'Group Settings',
      description: 'Privacy and permissions',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  ];

  // Filter actions based on user role
  const availableActions = adminActions.filter(action => {
    if (currentUserRole === 'member') return false;
    if (currentUserRole === 'admin' && ['promote_admin', 'group_settings'].includes(action.id)) {
      return false; // Only owners can promote admins or change core settings
    }
    return true;
  });

  const handleAction = (actionId: string) => {
    console.log(`Admin action: ${actionId}`, { groupName, selectedParticipant });
    
    switch (actionId) {
      case 'add_participant':
        // Open contact selector
        break;
      case 'remove_participant':
        if (selectedParticipant) {
          // Remove participant
        }
        break;
      case 'promote_admin':
        if (selectedParticipant) {
          // Promote to admin
        }
        break;
      case 'temp_admin':
        // Open temporary admin dialog
        break;
      case 'mute_participant':
        if (selectedParticipant) {
          // Mute for specified duration
        }
        break;
      case 'delete_messages':
        // Open message deletion interface
        break;
      case 'edit_group_info':
        // Open group info editor
        break;
      case 'group_settings':
        // Open advanced group settings
        break;
    }
    
    setSelectedAction(null);
    setSelectedParticipant('');
    onClose();
  };

  const renderActionDialog = () => {
    const action = adminActions.find(a => a.id === selectedAction);
    if (!action) return null;

    const needsParticipantSelection = ['remove_participant', 'promote_admin', 'mute_participant'].includes(action.id);

    return (
      <Dialog open={!!selectedAction} onOpenChange={() => setSelectedAction(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <action.icon className={`w-5 h-5 ${action.color}`} />
              <span>{action.title}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {needsParticipantSelection && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Participant
                </label>
                <select
                  value={selectedParticipant}
                  onChange={(e) => setSelectedParticipant(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a participant...</option>
                  {participants.filter(p => p !== 'You').map((participant) => (
                    <option key={participant} value={participant}>
                      {participant}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {action.id === 'temp_admin' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration
                </label>
                <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="1">1 hour</option>
                  <option value="6">6 hours</option>
                  <option value="24">1 day</option>
                  <option value="168">1 week</option>
                </select>
              </div>
            )}

            {action.id === 'mute_participant' && selectedParticipant && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mute Duration
                </label>
                <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="15">15 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="480">8 hours</option>
                  <option value="1440">24 hours</option>
                  <option value="10080">1 week</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => setSelectedAction(null)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleAction(action.id)}
              disabled={needsParticipantSelection && !selectedParticipant}
              className={`px-4 py-2 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                action.requiresConfirmation ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {action.requiresConfirmation ? 'Confirm' : 'Apply'}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  if (currentUserRole === 'member') {
    return null;
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-purple-600" />
              <span>Admin Powers</span>
            </DialogTitle>
            <p className="text-sm text-gray-500">
              Manage {groupName} as {currentUserRole}
            </p>
          </DialogHeader>

          <ScrollArea className="h-96 mt-4">
            <div className="grid grid-cols-2 gap-2 p-1">
              {availableActions.map((action) => {
                const IconComponent = action.icon;
                return (
                  <button
                    key={action.id}
                    onClick={() => setSelectedAction(action.id)}
                    className={`flex flex-col items-center space-y-2 p-3 ${action.bgColor} hover:shadow-sm rounded-lg transition-all duration-200`}
                  >
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <IconComponent className={`w-4 h-4 ${action.color}`} />
                    </div>
                    <div className="text-center">
                      <h4 className="font-medium text-gray-900 text-xs">{action.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5 leading-tight">{action.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollArea>

          <div className="flex justify-end mt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Done
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {renderActionDialog()}
    </>
  );
};

export default CompactAdminPowers;
