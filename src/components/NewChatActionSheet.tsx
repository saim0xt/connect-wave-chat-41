
import React from 'react';
import { X, Users, Radio, Share, Plus, Megaphone, UserPlus } from 'lucide-react';

interface NewChatActionSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewChatActionSheet: React.FC<NewChatActionSheetProps> = ({ isOpen, onClose }) => {
  const actions = [
    {
      id: 'group',
      icon: Users,
      title: 'Create Group',
      description: 'Create a group chat with multiple people',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'broadcast',
      icon: Megaphone,
      title: 'New Broadcast',
      description: 'Send a message to multiple contacts',
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'invite',
      icon: UserPlus,
      title: 'Invite Friends',
      description: 'Share the app with your friends',
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'channel',
      icon: Radio,
      title: 'Create Channel',
      description: 'Create a public broadcast channel',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const handleAction = (actionId: string) => {
    console.log(`Action triggered: ${actionId}`);
    // TODO: Implement specific actions
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-3xl w-full max-w-md animate-slide-in-bottom">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">New Chat Options</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-1">Choose how you want to start a conversation</p>
        </div>

        {/* Actions */}
        <div className="p-4 space-y-3">
          {actions.map((action) => {
            const IconComponent = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                className="w-full flex items-center space-x-4 p-4 bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 rounded-xl transition-all duration-200 hover:shadow-md group"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-gray-900 text-lg">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
                <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Plus className="w-4 h-4 text-gray-500" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            All chats are end-to-end encrypted for your privacy
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewChatActionSheet;
