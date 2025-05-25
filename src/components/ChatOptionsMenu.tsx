import React, { useState } from 'react';
import { MoreVertical, Settings, UserCheck, VolumeX, Trash2, AlertTriangle, Ban, Search, Star, Archive, Pin, Download, Volume2, Bell, BellOff, Image, FileText, Share, Zap, MessageSquare, Clock, Globe, Bot, Edit3 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Chat } from '../types/Message';
import ContactInfoDialog from './ContactInfoDialog';
import MediaGalleryDialog from './MediaGalleryDialog';
import ChatSettingsDialog from './ChatSettingsDialog';
import SmartReplyScreen from './ai/SmartReplyScreen';
import ScheduleMessageScreen from './ai/ScheduleMessageScreen';
import TranslateScreen from './ai/TranslateScreen';
import AutoReplyScreen from './ai/AutoReplyScreen';
import DraftManagerScreen from './ai/DraftManagerScreen';

interface ChatOptionsMenuProps {
  chat: Chat;
  onContactInfo: () => void;
  onChatSettings: () => void;
  onSearchMessages: () => void;
  onMuteChat: () => void;
  onClearChat: () => void;
  onReportChat: () => void;
  onBlockContact: () => void;
  onCall?: () => void;
  onVideoCall?: () => void;
}

const ChatOptionsMenu: React.FC<ChatOptionsMenuProps> = ({
  chat,
  onContactInfo,
  onChatSettings,
  onSearchMessages,
  onMuteChat,
  onClearChat,
  onReportChat,
  onBlockContact,
  onCall,
  onVideoCall
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [showMediaGallery, setShowMediaGallery] = useState(false);
  const [showChatSettings, setShowChatSettings] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  
  // AI Tools States
  const [showSmartReply, setShowSmartReply] = useState(false);
  const [showScheduleMessage, setShowScheduleMessage] = useState(false);
  const [showTranslate, setShowTranslate] = useState(false);
  const [showAutoReply, setShowAutoReply] = useState(false);
  const [showDraftManager, setShowDraftManager] = useState(false);

  const handleItemClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  const handleClearChat = () => {
    setShowClearDialog(false);
    onClearChat();
    setIsOpen(false);
  };

  const handleBlockContact = () => {
    setShowBlockDialog(false);
    onBlockContact();
    setIsOpen(false);
  };

  const handleReportChat = () => {
    setShowReportDialog(false);
    onReportChat();
    setIsOpen(false);
  };

  const exportChatHistory = () => {
    console.log('Exporting chat history...');
    const element = document.createElement('a');
    const file = new Blob(['Chat history export for ' + chat.name + '\n\nThis is a sample export of your chat history.'], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${chat.name}-chat-history.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setIsOpen(false);
  };

  const shareContact = () => {
    if (navigator.share) {
      navigator.share({
        title: `Contact: ${chat.name}`,
        text: `Connect with ${chat.name} on ConnectWave`,
        url: window.location.href
      }).catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(`Connect with ${chat.name} on ConnectWave: ${window.location.href}`);
    }
    setIsOpen(false);
  };

  const handleUpdateChatSettings = (settings: any) => {
    console.log('Updating chat settings:', settings);
    // Here you would typically update the chat settings in your state management
  };

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95">
            <MoreVertical className="w-5 h-5 text-white" />
          </button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent 
          align="end" 
          className="w-72 bg-white border shadow-xl rounded-xl animate-fade-in z-50 max-h-96 overflow-y-auto"
          sideOffset={5}
        >
          <DropdownMenuLabel className="text-gray-900 font-semibold px-4 py-3 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              <div>
                <div className="font-semibold">{chat.name}</div>
                <div className="text-xs text-gray-500">
                  {chat.isGroup ? `${chat.participants?.length || 0} members` : 'Contact'}
                </div>
              </div>
            </div>
          </DropdownMenuLabel>
          
          <DropdownMenuSeparator />
          
          {/* AI Tools Section */}
          <DropdownMenuLabel className="text-purple-600 font-semibold px-4 py-2 text-sm">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>AI Tools</span>
            </div>
          </DropdownMenuLabel>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowSmartReply(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <div>
              <span className="font-medium">Smart Reply</span>
              <p className="text-xs text-gray-500">AI-generated responses</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowScheduleMessage(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
          >
            <Clock className="w-5 h-5 text-green-600" />
            <div>
              <span className="font-medium">Schedule Message</span>
              <p className="text-xs text-gray-500">Send messages later</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowTranslate(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-orange-50 transition-colors cursor-pointer"
          >
            <Globe className="w-5 h-5 text-orange-600" />
            <div>
              <span className="font-medium">Translate</span>
              <p className="text-xs text-gray-500">Real-time translation</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowAutoReply(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            <Bot className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="font-medium">Auto Reply</span>
              <p className="text-xs text-gray-500">Intelligent responses</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowDraftManager(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-pink-50 transition-colors cursor-pointer"
          >
            <Edit3 className="w-5 h-5 text-pink-600" />
            <div>
              <span className="font-medium">Draft Manager</span>
              <p className="text-xs text-gray-500">Manage saved drafts</p>
            </div>
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          
          {/* Contact/Group Info */}
          <DropdownMenuItem 
            onClick={() => {
              setShowContactInfo(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <UserCheck className="w-5 h-5 text-blue-600" />
            <div>
              <span className="font-medium">{chat.isGroup ? 'Group Info' : 'Contact Info'}</span>
              <p className="text-xs text-gray-500">View profile and settings</p>
            </div>
          </DropdownMenuItem>
          
          {/* Media and Files */}
          <DropdownMenuItem 
            onClick={() => {
              setShowMediaGallery(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
          >
            <Image className="w-5 h-5 text-green-600" />
            <div>
              <span className="font-medium">Media & Files</span>
              <p className="text-xs text-gray-500">Photos, videos, documents</p>
            </div>
          </DropdownMenuItem>
          
          {/* Search Messages */}
          <DropdownMenuItem 
            onClick={() => handleItemClick(onSearchMessages)}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-purple-50 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5 text-purple-600" />
            <div>
              <span className="font-medium">Search Messages</span>
              <p className="text-xs text-gray-500">Find specific messages</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          {/* Chat Settings */}
          <DropdownMenuItem 
            onClick={() => {
              setShowChatSettings(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            <Settings className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="font-medium">Chat Settings</span>
              <p className="text-xs text-gray-500">Privacy, notifications, and more</p>
            </div>
          </DropdownMenuItem>
          
          {/* Chat Actions */}
          <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-yellow-50 transition-colors cursor-pointer">
            <Pin className="w-5 h-5 text-yellow-600" />
            <div>
              <span className="font-medium">{chat.pinned ? 'Unpin Chat' : 'Pin Chat'}</span>
              <p className="text-xs text-gray-500">Keep at top of chat list</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer">
            <Star className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="font-medium">Starred Messages</span>
              <p className="text-xs text-gray-500">View saved messages</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 hover:bg-cyan-50 transition-colors cursor-pointer">
            <Archive className="w-5 h-5 text-cyan-600" />
            <div>
              <span className="font-medium">Archive Chat</span>
              <p className="text-xs text-gray-500">Hide from main chat list</p>
            </div>
          </DropdownMenuItem>
          
          {/* Export Chat */}
          <DropdownMenuItem 
            onClick={exportChatHistory}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-teal-50 transition-colors cursor-pointer"
          >
            <Download className="w-5 h-5 text-teal-600" />
            <div>
              <span className="font-medium">Export Chat</span>
              <p className="text-xs text-gray-500">Download chat history</p>
            </div>
          </DropdownMenuItem>
          
          {/* Share Contact */}
          <DropdownMenuItem 
            onClick={shareContact}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-pink-50 transition-colors cursor-pointer"
          >
            <Share className="w-5 h-5 text-pink-600" />
            <div>
              <span className="font-medium">Share Contact</span>
              <p className="text-xs text-gray-500">Share with others</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          {/* Notification Settings */}
          <DropdownMenuItem 
            onClick={() => handleItemClick(onMuteChat)}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-orange-50 transition-colors cursor-pointer"
          >
            {chat.muted ? <Bell className="w-5 h-5 text-orange-600" /> : <BellOff className="w-5 h-5 text-orange-600" />}
            <div>
              <span className="font-medium">{chat.muted ? 'Unmute' : 'Mute'} Notifications</span>
              <p className="text-xs text-gray-500">
                {chat.muted ? 'Turn on notifications' : 'Stop receiving notifications'}
              </p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          {/* Destructive Actions */}
          <DropdownMenuItem 
            onClick={() => setShowClearDialog(true)}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-5 h-5 text-red-600" />
            <div>
              <span className="font-medium text-red-600">Clear Chat</span>
              <p className="text-xs text-gray-500">Delete all messages</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => setShowReportDialog(true)}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-yellow-50 transition-colors cursor-pointer"
          >
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <div>
              <span className="font-medium text-yellow-600">Report</span>
              <p className="text-xs text-gray-500">Report inappropriate content</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => setShowBlockDialog(true)}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <Ban className="w-5 h-5 text-red-600" />
            <div>
              <span className="font-medium text-red-600">Block Contact</span>
              <p className="text-xs text-gray-500">Block and report</p>
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Dialogs */}
      <ContactInfoDialog
        isOpen={showContactInfo}
        onClose={() => setShowContactInfo(false)}
        chat={chat}
        onCall={() => {
          onCall?.();
          setShowContactInfo(false);
        }}
        onVideoCall={() => {
          onVideoCall?.();
          setShowContactInfo(false);
        }}
        onMessage={() => setShowContactInfo(false)}
        onMute={onMuteChat}
        onBlock={onBlockContact}
        onDelete={() => console.log('Delete contact')}
      />

      <MediaGalleryDialog
        isOpen={showMediaGallery}
        onClose={() => setShowMediaGallery(false)}
      />

      <ChatSettingsDialog
        isOpen={showChatSettings}
        onClose={() => setShowChatSettings(false)}
        chat={chat}
        onUpdateSettings={handleUpdateChatSettings}
      />

      {/* Clear Chat Dialog */}
      <Dialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Trash2 className="w-5 h-5 text-red-600" />
              <span>Clear Chat History</span>
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to clear all messages in this chat? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-3 mt-6">
            <button 
              onClick={() => setShowClearDialog(false)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleClearChat}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Clear Chat
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Block Contact Dialog */}
      <Dialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Ban className="w-5 h-5 text-red-600" />
              <span>Block Contact</span>
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to block {chat.name}? They won't be able to send you messages or see your status.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-3 mt-6">
            <button 
              onClick={() => setShowBlockDialog(false)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleBlockContact}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Block Contact
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span>Report Chat</span>
            </DialogTitle>
            <DialogDescription>
              Help us keep ConnectWave safe. What would you like to report about this chat?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <button 
              onClick={handleReportChat}
              className="w-full text-left p-3 hover:bg-gray-50 rounded-lg border"
            >
              Spam or unwanted messages
            </button>
            <button 
              onClick={handleReportChat}
              className="w-full text-left p-3 hover:bg-gray-50 rounded-lg border"
            >
              Harassment or bullying
            </button>
            <button 
              onClick={handleReportChat}
              className="w-full text-left p-3 hover:bg-gray-50 rounded-lg border"
            >
              Inappropriate content
            </button>
            <button 
              onClick={handleReportChat}
              className="w-full text-left p-3 hover:bg-gray-50 rounded-lg border"
            >
              Impersonation
            </button>
            <button 
              onClick={handleReportChat}
              className="w-full text-left p-3 hover:bg-gray-50 rounded-lg border"
            >
              Other
            </button>
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button 
              onClick={() => setShowReportDialog(false)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Tools Screens */}
      <SmartReplyScreen
        isOpen={showSmartReply}
        onClose={() => setShowSmartReply(false)}
        chat={chat}
      />

      <ScheduleMessageScreen
        isOpen={showScheduleMessage}
        onClose={() => setShowScheduleMessage(false)}
        chat={chat}
      />

      <TranslateScreen
        isOpen={showTranslate}
        onClose={() => setShowTranslate(false)}
        chat={chat}
      />

      <AutoReplyScreen
        isOpen={showAutoReply}
        onClose={() => setShowAutoReply(false)}
        chat={chat}
      />

      <DraftManagerScreen
        isOpen={showDraftManager}
        onClose={() => setShowDraftManager(false)}
        chat={chat}
      />
    </>
  );
};

export default ChatOptionsMenu;
