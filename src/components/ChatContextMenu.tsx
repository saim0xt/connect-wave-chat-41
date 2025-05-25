
import React from 'react';
import { Pin, Archive, Trash2, Ban, Flag, VolumeX, Mail, Star } from 'lucide-react';
import { Chat } from '../types/Message';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from './ui/context-menu';

interface ChatContextMenuProps {
  children: React.ReactNode;
  chat: Chat;
  onAction: (action: string, chat: Chat) => void;
}

const ChatContextMenu: React.FC<ChatContextMenuProps> = ({ children, chat, onAction }) => {
  const handleAction = (action: string) => {
    onAction(action, chat);
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-56 bg-white shadow-lg border rounded-lg">
        <ContextMenuItem onClick={() => handleAction('pin')} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50">
          <Pin className="w-4 h-4 text-blue-600" />
          <span>{chat.pinned ? 'Unpin Chat' : 'Pin Chat'}</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={() => handleAction('star')} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50">
          <Star className="w-4 h-4 text-yellow-600" />
          <span>Star Chat</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={() => handleAction('mute')} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50">
          <VolumeX className="w-4 h-4 text-orange-600" />
          <span>{chat.muted ? 'Unmute' : 'Mute'}</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={() => handleAction('unread')} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50">
          <Mail className="w-4 h-4 text-purple-600" />
          <span>Mark as Unread</span>
        </ContextMenuItem>
        
        <ContextMenuSeparator />
        
        <ContextMenuItem onClick={() => handleAction('archive')} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50">
          <Archive className="w-4 h-4 text-gray-600" />
          <span>Archive Chat</span>
        </ContextMenuItem>
        
        <ContextMenuSeparator />
        
        <ContextMenuItem onClick={() => handleAction('block')} className="flex items-center space-x-2 px-3 py-2 hover:bg-red-50 text-red-600">
          <Ban className="w-4 h-4" />
          <span>{chat.isGroup ? 'Leave Group' : 'Block Contact'}</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={() => handleAction('report')} className="flex items-center space-x-2 px-3 py-2 hover:bg-red-50 text-red-600">
          <Flag className="w-4 h-4" />
          <span>Report</span>
        </ContextMenuItem>
        
        <ContextMenuItem onClick={() => handleAction('delete')} className="flex items-center space-x-2 px-3 py-2 hover:bg-red-50 text-red-600">
          <Trash2 className="w-4 h-4" />
          <span>Delete Chat</span>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default ChatContextMenu;
