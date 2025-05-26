import React, { useState } from 'react';
import { MoreVertical, Settings, UserCheck, VolumeX, Trash2, AlertTriangle, Ban, Search, Star, Archive, Pin, Download, Volume2, Bell, BellOff, Image, FileText, Share, Clock, Bot, MessageSquare, BarChart3, Folder, Reply, Calendar, Shield, QrCode, Users, Hash, Crown } from 'lucide-react';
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
import ScheduleSendScreen from './ai/ScheduleSendScreen';
import AutoReplyScreen from './ai/AutoReplyScreen';
import SummarizeChatScreen from './ai/SummarizeChatScreen';
import ThreadView from './ThreadView';
import PollCreator from './PollCreator';
import GroupFilesDialog from './GroupFilesDialog';
import GroupEventScheduler from './GroupEventScheduler';
import TemporaryAdminManager from './TemporaryAdminManager';
import GroupInviteManager from './GroupInviteManager';
import CompactAdminPowers from './CompactAdminPowers';
import CompactGroupEventScheduler from './CompactGroupEventScheduler';
import CompactGroupInviteManager from './CompactGroupInviteManager';
import GroupRoleManager from './GroupRoleManager';
import MessagePinManager from './MessagePinManager';
import GroupAnalytics from './GroupAnalytics';
import SubGroupManager from './SubGroupManager';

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
  const [showScheduleSend, setShowScheduleSend] = useState(false);
  const [showAutoReply, setShowAutoReply] = useState(false);
  const [showSummarizeChat, setShowSummarizeChat] = useState(false);
  const [showThreadView, setShowThreadView] = useState(false);
  const [showPollCreator, setShowPollCreator] = useState(false);
  const [showGroupFiles, setShowGroupFiles] = useState(false);
  const [showGroupEventScheduler, setShowGroupEventScheduler] = useState(false);
  const [showTempAdminManager, setShowTempAdminManager] = useState(false);
  const [showGroupInviteManager, setShowGroupInviteManager] = useState(false);
  const [showAdminPowers, setShowAdminPowers] = useState(false);
  const [showGroupRoles, setShowGroupRoles] = useState(false);
  const [showPinnedMessages, setShowPinnedMessages] = useState(false);
  const [showGroupAnalytics, setShowGroupAnalytics] = useState(false);
  const [showSubGroups, setShowSubGroups] = useState(false);
  const [isPinned, setIsPinned] = useState(chat.pinned || false);
  const [isMuted, setIsMuted] = useState(chat.muted || false);

  const handleItemClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  const handleClearChat = () => {
    setShowClearDialog(false);
    onClearChat();
    setIsOpen(false);
    console.log('Chat cleared for:', chat.name);
  };

  const handleBlockContact = () => {
    setShowBlockDialog(false);
    onBlockContact();
    setIsOpen(false);
    console.log('Contact blocked:', chat.name);
  };

  const handleReportChat = () => {
    setShowReportDialog(false);
    onReportChat();
    setIsOpen(false);
    console.log('Chat reported:', chat.name);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    onMuteChat();
    setIsOpen(false);
    console.log('Mute toggled for:', chat.name, 'New state:', !isMuted);
  };

  const handlePinToggle = () => {
    setIsPinned(!isPinned);
    setIsOpen(false);
    console.log('Pin toggled for:', chat.name, 'New state:', !isPinned);
  };

  const handleArchiveChat = () => {
    setIsOpen(false);
    console.log('Chat archived:', chat.name);
  };

  const handleViewStarredMessages = () => {
    setIsOpen(false);
    console.log('Viewing starred messages for:', chat.name);
  };

  const exportChatHistory = () => {
    console.log('Exporting chat history...');
    const chatData = {
      chatName: chat.name,
      exportDate: new Date().toISOString(),
      messages: [
        { sender: 'System', message: 'Chat export for ' + chat.name, timestamp: new Date().toISOString() },
        { sender: chat.name, message: 'Sample message from contact', timestamp: new Date().toISOString() },
        { sender: 'You', message: 'Sample reply message', timestamp: new Date().toISOString() }
      ],
      totalMessages: 127,
      participants: chat.isGroup ? chat.participants : [chat.name, 'You']
    };

    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `${chat.name}-chat-history-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setIsOpen(false);
  };

  const shareContact = () => {
    const shareData = {
      title: `Contact: ${chat.name}`,
      text: `Connect with ${chat.name} on ConnectWave`,
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData).catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(`${shareData.text}: ${shareData.url}`);
      console.log('Contact info copied to clipboard');
    }
    setIsOpen(false);
  };

  const handleUpdateChatSettings = (settings: any) => {
    console.log('Updating chat settings:', settings);
    // Update chat settings in your state management system
  };

  const handleCreatePoll = (poll: any) => {
    console.log('Poll created:', poll);
    // Integrate with your message system
  };

  const handleCreateEvent = (event: any) => {
    console.log('Group event created:', event);
    // Integrate with your message system to send event to group
  };

  const handleUpdateTempAdmins = (admins: any[]) => {
    console.log('Temporary admins updated:', admins);
    // Update group admin settings
  };

  const sampleMessage = {
    id: 1,
    text: "Let's discuss the new project timeline and deliverables.",
    sender: 'other' as const,
    senderName: chat.name,
    time: '2:15 PM',
    status: 'read' as const
  };

  const sampleThreadMessages = [
    {
      id: 2,
      text: "I think we should prioritize the frontend work first.",
      sender: 'me' as const,
      senderName: 'You',
      time: '2:16 PM',
      status: 'read' as const
    },
    {
      id: 3,
      text: "That makes sense. When can we start?",
      sender: 'other' as const,
      senderName: chat.name,
      time: '2:17 PM',
      status: 'read' as const
    }
  ];

  const sampleGroupMembers = [
    { id: '1', name: 'Alice Johnson', role: 'admin' as const, joinedAt: '2024-01-15', lastActive: '2024-01-20' },
    { id: '2', name: 'Bob Smith', role: 'moderator' as const, joinedAt: '2024-01-20', lastActive: '2024-01-19' },
    { id: '3', name: 'Carol Davis', role: 'member' as const, joinedAt: '2024-01-25', lastActive: '2024-01-18' }
  ];

  const samplePinnedMessages = [
    {
      id: 101,
      text: "Welcome to the group! Please read the guidelines in the pinned messages.",
      senderName: 'Admin',
      pinnedAt: '2024-01-15T10:00:00Z',
      pinnedBy: 'Alice Johnson',
      originalTime: '10:00 AM'
    }
  ];

  const sampleAnalytics = {
    totalMessages: 15420,
    activeMembers: 127,
    messagesThisWeek: 234,
    peakHour: '8:00 PM',
    topSenders: [
      { name: 'Alice Johnson', count: 892, percentage: 25 },
      { name: 'Bob Smith', count: 634, percentage: 18 },
      { name: 'Carol Davis', count: 445, percentage: 12 }
    ],
    dailyActivity: [
      { day: 'Mon', messages: 45, members: 20 },
      { day: 'Tue', messages: 52, members: 23 },
      { day: 'Wed', messages: 38, members: 18 },
      { day: 'Thu', messages: 61, members: 25 },
      { day: 'Fri', messages: 43, members: 19 },
      { day: 'Sat', messages: 28, members: 15 },
      { day: 'Sun', messages: 31, members: 16 }
    ],
    hourlyActivity: [
      { hour: '00', messages: 2 }, { hour: '01', messages: 1 }, { hour: '02', messages: 0 },
      { hour: '03', messages: 1 }, { hour: '04', messages: 0 }, { hour: '05', messages: 2 },
      { hour: '06', messages: 8 }, { hour: '07', messages: 15 }, { hour: '08', messages: 25 },
      { hour: '09', messages: 35 }, { hour: '10', messages: 28 }, { hour: '11', messages: 22 },
      { hour: '12', messages: 18 }, { hour: '13', messages: 20 }, { hour: '14', messages: 24 },
      { hour: '15', messages: 30 }, { hour: '16', messages: 32 }, { hour: '17', messages: 28 },
      { hour: '18', messages: 35 }, { hour: '19', messages: 42 }, { hour: '20', messages: 45 },
      { hour: '21', messages: 38 }, { hour: '22', messages: 25 }, { hour: '23', messages: 12 }
    ],
    messageTypes: [
      { type: 'Text', count: 8520, color: '#8884d8' },
      { type: 'Image', count: 3240, color: '#82ca9d' },
      { type: 'Voice', count: 1680, color: '#ffc658' },
      { type: 'Video', count: 980, color: '#ff7300' },
      { type: 'Document', count: 1000, color: '#8dd1e1' }
    ]
  };

  const sampleSubGroups = [
    {
      id: '1',
      name: 'general',
      description: 'General discussions and announcements',
      type: 'public' as const,
      memberCount: 45,
      messageCount: 892,
      isPinned: true,
      createdAt: '2024-01-15T10:00:00Z',
      lastActivity: '2024-01-20T15:30:00Z'
    },
    {
      id: '2',
      name: 'random',
      description: 'Off-topic conversations and fun stuff',
      type: 'public' as const,
      memberCount: 32,
      messageCount: 567,
      isPinned: false,
      createdAt: '2024-01-18T14:20:00Z',
      lastActivity: '2024-01-19T09:15:00Z'
    }
  ];

  const handleSendThreadReply = (text: string) => {
    console.log('Thread reply sent:', text);
  };

  const handleThreadReact = (messageId: number, reaction: any) => {
    console.log('Thread reaction:', messageId, reaction);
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
          
          {chat.isGroup && (
            <>
              <DropdownMenuItem 
                onClick={() => {
                  setShowAdminPowers(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-purple-50 transition-colors cursor-pointer"
              >
                <Shield className="w-5 h-5 text-purple-600" />
                <div>
                  <span className="font-medium">Admin Powers</span>
                  <p className="text-xs text-gray-500">Manage group settings & members</p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={() => {
                  setShowGroupInviteManager(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <QrCode className="w-5 h-5 text-green-600" />
                <div>
                  <span className="font-medium">Invite via Link/QR</span>
                  <p className="text-xs text-gray-500">Share group invite</p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={() => {
                  setShowGroupRoles(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-purple-50 transition-colors cursor-pointer"
              >
                <Crown className="w-5 h-5 text-purple-600" />
                <div>
                  <span className="font-medium">Group Roles</span>
                  <p className="text-xs text-gray-500">Manage member permissions</p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={() => {
                  setShowPinnedMessages(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Pin className="w-5 h-5 text-blue-600" />
                <div>
                  <span className="font-medium">Pinned Messages</span>
                  <p className="text-xs text-gray-500">View important messages</p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={() => {
                  setShowGroupAnalytics(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <BarChart3 className="w-5 h-5 text-green-600" />
                <div>
                  <span className="font-medium">Group Analytics</span>
                  <p className="text-xs text-gray-500">Activity stats and insights</p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={() => {
                  setShowSubGroups(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                <Hash className="w-5 h-5 text-indigo-600" />
                <div>
                  <span className="font-medium">Sub-Groups</span>
                  <p className="text-xs text-gray-500">Topic-based channels</p>
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuItem 
                onClick={() => {
                  setShowThreadView(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Reply className="w-5 h-5 text-blue-600" />
                <div>
                  <span className="font-medium">View Threads</span>
                  <p className="text-xs text-gray-500">See threaded conversations</p>
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuItem 
                onClick={() => {
                  setShowPollCreator(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <BarChart3 className="w-5 h-5 text-green-600" />
                <div>
                  <span className="font-medium">Create Poll</span>
                  <p className="text-xs text-gray-500">Get group opinions quickly</p>
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuItem 
                onClick={() => {
                  setShowGroupFiles(true);
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-3 hover:bg-orange-50 transition-colors cursor-pointer"
              >
                <Folder className="w-5 h-5 text-orange-600" />
                <div>
                  <span className="font-medium">Group Files</span>
                  <p className="text-xs text-gray-500">Organized docs & files</p>
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
            </>
          )}
          
          <DropdownMenuItem 
            onClick={() => {
              setShowScheduleSend(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-purple-50 transition-colors cursor-pointer"
          >
            <Clock className="w-5 h-5 text-purple-600" />
            <div>
              <span className="font-medium">Schedule Send</span>
              <p className="text-xs text-gray-500">Plan messages for later</p>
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
              <span className="font-medium">Auto-Reply</span>
              <p className="text-xs text-gray-500">Set automatic responses</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={() => {
              setShowSummarizeChat(true);
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-teal-50 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 text-teal-600" />
            <div>
              <span className="font-medium">Summarize Chat</span>
              <p className="text-xs text-gray-500">AI-powered conversation summary</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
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
              <p className="text-xs text-gray-500">Photos, videos, quick access</p>
            </div>
          </DropdownMenuItem>
          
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
          
          <DropdownMenuItem 
            onClick={handlePinToggle}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-yellow-50 transition-colors cursor-pointer"
          >
            <Pin className="w-5 h-5 text-yellow-600" />
            <div>
              <span className="font-medium">{isPinned ? 'Unpin Chat' : 'Pin Chat'}</span>
              <p className="text-xs text-gray-500">Keep at top of chat list</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={handleViewStarredMessages}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            <Star className="w-5 h-5 text-indigo-600" />
            <div>
              <span className="font-medium">Starred Messages</span>
              <p className="text-xs text-gray-500">View saved messages</p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuItem 
            onClick={handleArchiveChat}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-cyan-50 transition-colors cursor-pointer"
          >
            <Archive className="w-5 h-5 text-cyan-600" />
            <div>
              <span className="font-medium">Archive Chat</span>
              <p className="text-xs text-gray-500">Hide from main chat list</p>
            </div>
          </DropdownMenuItem>
          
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
          
          <DropdownMenuItem 
            onClick={handleMuteToggle}
            className="flex items-center space-x-3 px-4 py-3 hover:bg-orange-50 transition-colors cursor-pointer"
          >
            {isMuted ? <Bell className="w-5 h-5 text-orange-600" /> : <BellOff className="w-5 h-5 text-orange-600" />}
            <div>
              <span className="font-medium">{isMuted ? 'Unmute' : 'Mute'} Notifications</span>
              <p className="text-xs text-gray-500">
                {isMuted ? 'Turn on notifications' : 'Stop receiving notifications'}
              </p>
            </div>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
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

      <ScheduleSendScreen
        isOpen={showScheduleSend}
        onClose={() => setShowScheduleSend(false)}
        chatName={chat.name}
      />

      <AutoReplyScreen
        isOpen={showAutoReply}
        onClose={() => setShowAutoReply(false)}
        chatName={chat.name}
      />

      <SummarizeChatScreen
        isOpen={showSummarizeChat}
        onClose={() => setShowSummarizeChat(false)}
        chatName={chat.name}
      />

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

      <Dialog open={showThreadView} onOpenChange={setShowThreadView}>
        <DialogContent className="max-w-4xl h-[80vh] p-0 overflow-hidden">
          <ThreadView
            parentMessage={sampleMessage}
            threadMessages={sampleThreadMessages}
            onBack={() => setShowThreadView(false)}
            onSendReply={handleSendThreadReply}
            onReact={handleThreadReact}
          />
        </DialogContent>
      </Dialog>

      <PollCreator
        isOpen={showPollCreator}
        onClose={() => setShowPollCreator(false)}
        onCreatePoll={handleCreatePoll}
      />

      <GroupFilesDialog
        isOpen={showGroupFiles}
        onClose={() => setShowGroupFiles(false)}
        groupName={chat.name}
      />

      <GroupEventScheduler
        isOpen={showGroupEventScheduler}
        onClose={() => setShowGroupEventScheduler(false)}
        groupName={chat.name}
        onCreateEvent={handleCreateEvent}
      />

      <TemporaryAdminManager
        isOpen={showTempAdminManager}
        onClose={() => setShowTempAdminManager(false)}
        groupName={chat.name}
        groupParticipants={chat.participants || ['Alice Johnson', 'Bob Smith', 'Carol Davis']}
        onUpdateTempAdmins={handleUpdateTempAdmins}
      />

      <GroupInviteManager
        isOpen={showGroupInviteManager}
        onClose={() => setShowGroupInviteManager(false)}
        groupName={chat.name}
        groupId={chat.id.toString()}
      />

      <CompactAdminPowers
        isOpen={showAdminPowers}
        onClose={() => setShowAdminPowers(false)}
        groupName={chat.name}
        participants={chat.participants || ['Alice Johnson', 'Bob Smith', 'Carol Davis']}
        currentUserRole="admin"
      />

      <CompactGroupEventScheduler
        isOpen={showGroupEventScheduler}
        onClose={() => setShowGroupEventScheduler(false)}
        groupName={chat.name}
        onCreateEvent={handleCreateEvent}
      />

      <CompactGroupInviteManager
        isOpen={showGroupInviteManager}
        onClose={() => setShowGroupInviteManager(false)}
        groupName={chat.name}
        groupId={chat.id.toString()}
      />

      <GroupRoleManager
        isOpen={showGroupRoles}
        onClose={() => setShowGroupRoles(false)}
        groupName={chat.name}
        members={sampleGroupMembers}
        currentUserRole="admin"
        onUpdateRole={(memberId, newRole) => console.log('Role updated:', memberId, newRole)}
        onRemoveMember={(memberId) => console.log('Member removed:', memberId)}
      />

      <MessagePinManager
        isOpen={showPinnedMessages}
        onClose={() => setShowPinnedMessages(false)}
        groupName={chat.name}
        pinnedMessages={samplePinnedMessages}
        onUnpinMessage={(messageId) => console.log('Message unpinned:', messageId)}
        onJumpToMessage={(messageId) => console.log('Jump to message:', messageId)}
        currentUserRole="admin"
      />

      <GroupAnalytics
        isOpen={showGroupAnalytics}
        onClose={() => setShowGroupAnalytics(false)}
        groupName={chat.name}
        analytics={sampleAnalytics}
      />

      <SubGroupManager
        isOpen={showSubGroups}
        onClose={() => setShowSubGroups(false)}
        groupName={chat.name}
        subGroups={sampleSubGroups}
        currentUserRole="admin"
        onCreateSubGroup={(subGroup) => console.log('Sub-group created:', subGroup)}
        onEditSubGroup={(id, updates) => console.log('Sub-group edited:', id, updates)}
        onDeleteSubGroup={(id) => console.log('Sub-group deleted:', id)}
        onJoinSubGroup={(id) => console.log('Joined sub-group:', id)}
      />
    </>
  );
};

export default ChatOptionsMenu;
