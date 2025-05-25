
import React from 'react';
import { Pin, Trash2, Block, Archive, VolumeX, Mail } from 'lucide-react';
import { Chat } from '../types/Message';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';

interface ChatContextMenuProps {
  chat: Chat;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onPin: () => void;
  onRemove: () => void;
  onBlock: () => void;
  onReport: () => void;
  onArchive: () => void;
  onMute: () => void;
  onMarkUnread: () => void;
  children: React.ReactNode;
}

const ChatContextMenu: React.FC<ChatContextMenuProps> = ({
  chat,
  isOpen,
  onOpenChange,
  onPin,
  onRemove,
  onBlock,
  onReport,
  onArchive,
  onMute,
  onMarkUnread,
  children
}) => {
  const menuItems = [
    {
      icon: Pin,
      label: chat.pinned ? 'Unpin Chat' : 'Pin Chat',
      action: onPin,
      className: 'text-purple-600 hover:bg-purple-50'
    },
    {
      icon: Archive,
      label: 'Archive',
      action: onArchive,
      className: 'text-blue-600 hover:bg-blue-50'
    },
    {
      icon: VolumeX,
      label: chat.muted ? 'Unmute' : 'Mute',
      action: onMute,
      className: 'text-orange-600 hover:bg-orange-50'
    },
    {
      icon: Mail,
      label: 'Mark as Unread',
      action: onMarkUnread,
      className: 'text-green-600 hover:bg-green-50'
    },
    {
      icon: Block,
      label: 'Block Contact',
      action: onBlock,
      className: 'text-red-600 hover:bg-red-50'
    },
    {
      icon: Trash2,
      label: 'Remove Chat',
      action: onRemove,
      className: 'text-red-600 hover:bg-red-50'
    }
  ];

  const handleAction = (action: () => void) => {
    action();
    onOpenChange(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent 
        className="w-48 p-1 bg-white shadow-lg border rounded-lg" 
        align="end"
        side="right"
        sideOffset={8}
      >
        <div className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => handleAction(item.action)}
                className={`w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-md transition-colors ${item.className}`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ChatContextMenu;
