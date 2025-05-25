
import React from 'react';
import { X, Pin, Archive, Trash2, Ban, Flag, VolumeX, MarkAsUnread, Star } from 'lucide-react';
import { Chat } from '../types/Message';

interface ChatOptionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
  onAction: (action: string, chat: Chat) => void;
}

const ChatOptionsSheet: React.FC<ChatOptionsSheetProps> = ({ isOpen, onClose, chat, onAction }) => {
  const actions = [
    {
      id: 'pin',
      icon: Pin,
      title: chat.pinned ? 'Unpin Chat' : 'Pin Chat',
      description: chat.pinned ? 'Remove from pinned chats' : 'Keep this chat at the top',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'star',
      icon: Star,
      title: 'Star Chat',
      description: 'Add to starred conversations',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'mute',
      icon: VolumeX,
      title: chat.muted ? 'Unmute' : 'Mute',
      description: chat.muted ? 'Turn on notifications' : 'Turn off notifications',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'unread',
      icon: MarkAsUnread,
      title: 'Mark as Unread',
      description: 'Mark this conversation as unread',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'archive',
      icon: Archive,
      title: 'Archive Chat',
      description: 'Hide this chat from main list',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      id: 'block',
      icon: Ban,
      title: chat.isGroup ? 'Leave Group' : 'Block Contact',
      description: chat.isGroup ? 'You will no longer receive messages' : 'Block this contact',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 'report',
      icon: Flag,
      title: 'Report',
      description: chat.isGroup ? 'Report this group' : 'Report this contact',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 'delete',
      icon: Trash2,
      title: 'Delete Chat',
      description: 'Delete this conversation permanently',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const handleAction = (actionId: string) => {
    onAction(actionId, chat);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-3xl w-full max-w-md animate-slide-in-bottom">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{chat.name}</h2>
                <p className="text-sm text-gray-600">
                  {chat.isGroup ? `${chat.participants?.length} members` : chat.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
          {actions.map((action) => {
            const IconComponent = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                className="w-full flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-xl transition-all duration-200 group"
              >
                <div className={`w-10 h-10 ${action.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <IconComponent className={`w-5 h-5 ${action.color}`} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-gray-900">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            Long press on any chat to access these options
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatOptionsSheet;
