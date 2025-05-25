
import React, { useState } from 'react';
import { MoreVertical, Settings, Image, UserCheck, VolumeX, Trash2, AlertTriangle, Ban, Search, Star, Archive, Pin, Download } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Chat } from '../types/Message';

interface ChatOptionsMenuProps {
  chat: Chat;
  onContactInfo: () => void;
  onChatSettings: () => void;
  onSearchMessages: () => void;
  onMuteChat: () => void;
  onClearChat: () => void;
  onReportChat: () => void;
  onBlockContact: () => void;
}

const ChatOptionsMenu: React.FC<ChatOptionsMenuProps> = ({
  chat,
  onContactInfo,
  onChatSettings,
  onSearchMessages,
  onMuteChat,
  onClearChat,
  onReportChat,
  onBlockContact
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleItemClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95">
          <MoreVertical className="w-5 h-5 text-white" />
        </button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-64 bg-white border shadow-xl rounded-xl animate-fade-in z-50"
        sideOffset={5}
      >
        <DropdownMenuLabel className="text-gray-900 font-semibold px-4 py-3">
          Chat Options
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onContactInfo)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer"
        >
          <UserCheck className="w-5 h-5 text-blue-600" />
          <span className="font-medium">Contact Info</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onSearchMessages)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-purple-50 transition-colors cursor-pointer"
        >
          <Search className="w-5 h-5 text-purple-600" />
          <span className="font-medium">Search Messages</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onChatSettings)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
        >
          <Settings className="w-5 h-5 text-green-600" />
          <span className="font-medium">Chat Settings</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-yellow-50 transition-colors cursor-pointer">
          <Pin className="w-5 h-5 text-yellow-600" />
          <span className="font-medium">{chat.pinned ? 'Unpin Chat' : 'Pin Chat'}</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer">
          <Star className="w-5 h-5 text-indigo-600" />
          <span className="font-medium">Starred Messages</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-cyan-50 transition-colors cursor-pointer">
          <Archive className="w-5 h-5 text-cyan-600" />
          <span className="font-medium">Archive Chat</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onMuteChat)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-orange-50 transition-colors cursor-pointer"
        >
          <VolumeX className="w-5 h-5 text-orange-600" />
          <span className="font-medium">{chat.muted ? 'Unmute' : 'Mute'} Notifications</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onClearChat)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <Trash2 className="w-5 h-5 text-red-600" />
          <span className="font-medium">Clear Chat</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onReportChat)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-yellow-50 transition-colors cursor-pointer"
        >
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <span className="font-medium">Report</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => handleItemClick(onBlockContact)}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <Ban className="w-5 h-5 text-red-600" />
          <span className="font-medium">Block Contact</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChatOptionsMenu;
