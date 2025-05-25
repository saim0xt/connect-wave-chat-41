import React, { useState, useEffect, useRef } from 'react';
import { Search, Camera, Edit, Pin, Archive, MoreVertical, Users, MessageCircle, Video, Phone, Plus, User } from 'lucide-react';
import { Chat } from '../types/Message';
import ChatContextMenu from './ChatContextMenu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ScrollArea } from './ui/scroll-area';
import CompactNewChat from './CompactNewChat';
import CompactProfile from './CompactProfile';
import CompactMoreActions from './CompactMoreActions';

interface ChatListProps {
  onSelectChat: (chat: Chat) => void;
  onNewChat?: () => void;
  onContactProfile?: () => void;
  onNewChatActions?: () => void;
  onChatLongPress?: (chat: Chat) => void;
}

const ChatList: React.FC<ChatListProps> = ({
  onSelectChat,
  onNewChat,
  onContactProfile,
  onNewChatActions,
  onChatLongPress
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showNewChatDialog, setShowNewChatDialog] = useState(false);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [showActionsDialog, setShowActionsDialog] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [hideSecondaryHeaders, setHideSecondaryHeaders] = useState(false);
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();

  const chats: Chat[] = [{
    id: 1,
    name: 'Sarah Wilson',
    lastMessage: 'Hey! How are you doing?',
    time: '10:30',
    unread: 2,
    online: true,
    avatar: '/placeholder.svg',
    pinned: true,
    muted: false,
    lastSeen: 'Online'
  }, {
    id: 2,
    name: 'Family Group',
    lastMessage: 'Mom: Don\'t forget dinner at 7!',
    time: '09:45',
    unread: 5,
    isGroup: true,
    avatar: '/placeholder.svg',
    pinned: true,
    muted: false,
    participants: ['Mom', 'Dad', 'Sister', 'You'],
    description: 'Our lovely family chat'
  }, {
    id: 3,
    name: 'Work Team',
    lastMessage: 'Alex: Meeting postponed to 3 PM',
    time: '08:30',
    unread: 12,
    isGroup: true,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: false,
    participants: ['Alex', 'Jamie', 'Chris', 'Sam', 'You'],
    description: 'Project Collaboration'
  }, {
    id: 4,
    name: 'Mom',
    lastMessage: 'Love you! Take care ❤️',
    time: 'Yesterday',
    unread: 0,
    online: false,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: false,
    lastSeen: '2 hours ago'
  }, {
    id: 5,
    name: 'Alex Chen',
    lastMessage: 'Thanks for the help! 👍',
    time: 'Yesterday',
    unread: 0,
    online: true,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: true,
    lastSeen: 'Online'
  }, {
    id: 6,
    name: 'Book Club',
    lastMessage: 'Emma: Next book suggestions?',
    time: 'Tuesday',
    unread: 8,
    isGroup: true,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: false,
    participants: ['Emma', 'David', 'Lisa', 'Tom', 'You'],
    description: 'Monthly book discussions'
  }, {
    id: 7,
    name: 'Study Group',
    lastMessage: 'Mike: Assignment due tomorrow!',
    time: 'Monday',
    unread: 15,
    isGroup: true,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: false,
    participants: ['Mike', 'Anna', 'Ben', 'You'],
    description: 'Computer Science Study Group'
  }, {
    id: 8,
    name: 'Gaming Squad',
    lastMessage: 'Tonight at 9 PM?',
    time: 'Monday',
    unread: 3,
    isGroup: true,
    avatar: '/placeholder.svg',
    pinned: false,
    muted: false,
    participants: ['Jake', 'Ryan', 'Sam', 'You'],
    description: 'Weekly gaming sessions'
  }];

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      setHideSecondaryHeaders(true);
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Set new timeout to restore headers after scrolling stops
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
        setHideSecondaryHeaders(false);
      }, 1000); // 1 second after scrolling stops
    };

    const scrollElement = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => {
        scrollElement.removeEventListener('scroll', handleScroll);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }
  }, []);

  const filteredChats = chats.filter(chat => {
    const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase()) || chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === 'groups') return matchesSearch && chat.isGroup;
    if (activeFilter === 'unread') return matchesSearch && chat.unread > 0;
    if (activeFilter === 'personal') return matchesSearch && !chat.isGroup;
    return matchesSearch;
  });

  const pinnedChats = filteredChats.filter(chat => chat.pinned);
  const regularChats = filteredChats.filter(chat => !chat.pinned);

  const getTotalUnread = () => {
    return chats.reduce((total, chat) => total + chat.unread, 0);
  };

  const handleChatSelect = (chat: Chat) => {
    onSelectChat(chat);
  };

  const handleChatAction = (action: string, chat: Chat) => {
    console.log(`Chat action: ${action} for`, chat.name);
    // TODO: Implement specific actions
  };

  const handleNewChatSelect = (chat: Chat) => {
    setShowNewChatDialog(false);
    onSelectChat(chat);
  };

  const renderChat = (chat: Chat) => (
    <ChatContextMenu key={chat.id} chat={chat} onAction={handleChatAction}>
      <div 
        onClick={() => handleChatSelect(chat)}
        className="flex items-center space-x-3 p-4 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 cursor-pointer transition-all duration-200 border-b border-gray-100 group"
      >
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-sm">
              {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          {chat.online && !chat.isGroup && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>}
          {chat.isGroup && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-white">
              <Users className="w-2 h-2 text-white" />
            </div>}
          {chat.muted && <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white">
              <span className="text-white text-xs">🔇</span>
            </div>}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2 min-w-0">
              <h3 className="font-bold text-gray-900 truncate text-sm">{chat.name}</h3>
              {chat.pinned && <Pin className="w-3 h-3 text-purple-500 flex-shrink-0" />}
            </div>
            <span className="text-xs text-gray-500 font-medium flex-shrink-0">{chat.time}</span>
          </div>
          <p className="text-sm text-gray-600 truncate font-medium">{chat.lastMessage}</p>
          {chat.isGroup && chat.description && <p className="text-xs text-gray-400 truncate">{chat.description}</p>}
        </div>
        
        <div className="flex flex-col items-end space-y-1 flex-shrink-0">
          {chat.unread > 0 && <div className={`min-w-5 h-5 ${chat.muted ? 'bg-gray-400' : 'bg-gradient-to-r from-purple-500 to-blue-500'} rounded-full flex items-center justify-center px-1`}>
              <span className="text-xs text-white font-bold">
                {chat.unread > 99 ? '99+' : chat.unread}
              </span>
            </div>}
        </div>
      </div>
    </ChatContextMenu>
  );

  return (
    <>
      <div className="h-full flex flex-col bg-white overflow-hidden">
        {/* Main Header - Always visible */}
        <div className={`p-4 border-b bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 flex-shrink-0 transition-all duration-300 ${hideSecondaryHeaders ? 'pb-2' : ''}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Chats
              </h1>
              <p className="text-sm text-gray-600 font-medium">
                {getTotalUnread()} unread • {chats.length} chats
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Dialog open={showNewChatDialog} onOpenChange={setShowNewChatDialog}>
                <DialogTrigger asChild>
                  <button 
                    className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all duration-200" 
                    title="New Chat"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-md h-[80vh] p-0 flex flex-col">
                  <DialogHeader className="p-4 border-b flex-shrink-0">
                    <DialogTitle>New Chat</DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="flex-1">
                    <CompactNewChat onSelectChat={handleNewChatSelect} />
                  </ScrollArea>
                </DialogContent>
              </Dialog>

              <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
                <DialogTrigger asChild>
                  <button 
                    className="p-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:shadow-lg transition-all duration-200" 
                    title="Profile"
                  >
                    <User className="w-5 h-5" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-md h-[70vh] p-0 flex flex-col">
                  <DialogHeader className="p-4 border-b flex-shrink-0">
                    <DialogTitle>Profile</DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="flex-1">
                    <CompactProfile />
                  </ScrollArea>
                </DialogContent>
              </Dialog>

              <Dialog open={showActionsDialog} onOpenChange={setShowActionsDialog}>
                <DialogTrigger asChild>
                  <button 
                    className="p-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:shadow-lg transition-all duration-200" 
                    title="More Actions"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-md h-[80vh] p-0 flex flex-col">
                  <DialogHeader className="p-4 border-b flex-shrink-0">
                    <DialogTitle>More Actions</DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="flex-1">
                    <CompactMoreActions />
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Search Bar - Collapsible */}
          <div className={`relative transition-all duration-300 ${hideSecondaryHeaders ? 'mb-0 opacity-0 transform -translate-y-2 pointer-events-none h-0 overflow-hidden' : 'mb-4 opacity-100 transform translate-y-0'}`}>
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search chats..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm text-sm" />
          </div>

          {/* Filter Tabs - Collapsible */}
          <div className={`transition-all duration-300 ${hideSecondaryHeaders ? 'opacity-0 transform -translate-y-2 pointer-events-none h-0 overflow-hidden' : 'opacity-100 transform translate-y-0'}`}>
            <div className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm">
              {[{
              id: 'all',
              label: 'All'
            }, {
              id: 'personal',
              label: 'Personal'
            }, {
              id: 'groups',
              label: 'Groups'
            }, {
              id: 'unread',
              label: 'Unread'
            }].map(({
              id,
              label
            }) => <button key={id} onClick={() => setActiveFilter(id)} className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${activeFilter === id ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-100'}`}>
                  {label}
                </button>)}
            </div>
          </div>
        </div>

        {/* Status Bar - Collapsible */}
        <div className={`px-4 py-3 border-b bg-gradient-to-r from-green-50 to-blue-50 flex-shrink-0 transition-all duration-300 ${hideSecondaryHeaders ? 'opacity-0 transform -translate-y-2 pointer-events-none h-0 overflow-hidden py-0' : 'opacity-100 transform translate-y-0'}`}>
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-white/50 rounded-xl p-2 transition-all">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-800 text-sm">My Status</p>
              <p className="text-xs text-gray-500">Tap to add status update</p>
            </div>
            <div className="flex items-center space-x-1 flex-shrink-0">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-600 font-medium">Active</span>
            </div>
          </div>
        </div>

        {/* Chat List - Scrollable */}
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          {pinnedChats.length > 0 && <div>
              <div className="px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border-b">
                <div className="flex items-center space-x-2">
                  <Pin className="w-3 h-3 text-purple-500" />
                  <h3 className="text-xs font-bold text-gray-700">Pinned</h3>
                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full font-bold">
                    {pinnedChats.length}
                  </span>
                </div>
              </div>
              {pinnedChats.map(renderChat)}
            </div>}
          
          {regularChats.length > 0 && <div>
              {pinnedChats.length > 0 && <div className="px-4 py-2 bg-gradient-to-r from-gray-50 to-blue-50 border-b">
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="w-3 h-3 text-gray-500" />
                    <h3 className="text-xs font-bold text-gray-700">All Chats</h3>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full font-bold">
                      {regularChats.length}
                    </span>
                  </div>
                </div>}
              {regularChats.map(renderChat)}
            </div>}

          {filteredChats.length === 0 && <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <MessageCircle className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-lg font-bold">No chats found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>}
        </ScrollArea>
      </div>
    </>
  );
};

export default ChatList;
