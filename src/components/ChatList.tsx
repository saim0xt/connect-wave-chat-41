
import React, { useState } from 'react';
import { Search, Camera, Edit, Pin, Archive, MoreVertical, Users, MessageCircle, Video, Phone, Plus } from 'lucide-react';
import { Chat } from '../types/Message';

interface ChatListProps {
  onSelectChat: (chat: Chat) => void;
}

const ChatList: React.FC<ChatListProps> = ({ onSelectChat }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const chats: Chat[] = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    }
  ];

  const filteredChats = chats.filter(chat => {
    const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    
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

  const renderChat = (chat: Chat) => (
    <div
      key={chat.id}
      onClick={() => handleChatSelect(chat)}
      className="flex items-center space-x-3 p-4 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 cursor-pointer transition-all duration-200 border-b border-gray-100 group touch-manipulation active:scale-98"
    >
      <div className="relative">
        <div className="w-14 h-14 bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">
            {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </span>
        </div>
        {chat.online && !chat.isGroup && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
        )}
        {chat.isGroup && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <Users className="w-3 h-3 text-white" />
          </div>
        )}
        {chat.muted && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <span className="text-white text-xs">🔇</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-gray-900 truncate">{chat.name}</h3>
            {chat.pinned && <Pin className="w-4 h-4 text-purple-500" />}
            {chat.isGroup && (
              <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full font-medium">
                {chat.participants?.length} members
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs text-gray-500 font-medium">{chat.time}</span>
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded transition-all touch-manipulation">
              <MoreVertical className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600 truncate font-medium">{chat.lastMessage}</p>
        {chat.isGroup && chat.description && (
          <p className="text-xs text-gray-400 truncate">{chat.description}</p>
        )}
      </div>
      
      <div className="flex flex-col items-end space-y-2">
        {chat.unread > 0 && (
          <div className={`min-w-6 h-6 ${chat.muted ? 'bg-gray-400' : 'bg-gradient-to-r from-purple-500 to-blue-500'} rounded-full flex items-center justify-center shadow-lg`}>
            <span className="text-xs text-white font-bold">
              {chat.unread > 99 ? '99+' : chat.unread}
            </span>
          </div>
        )}
        <div className="flex space-x-1">
          <button className="opacity-0 group-hover:opacity-100 p-1 text-green-500 hover:bg-green-50 rounded transition-all touch-manipulation">
            <Phone className="w-4 h-4" />
          </button>
          <button className="opacity-0 group-hover:opacity-100 p-1 text-blue-500 hover:bg-blue-50 rounded transition-all touch-manipulation">
            <Video className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Enhanced Header */}
      <div className="p-4 border-b bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Chats
            </h1>
            <p className="text-sm text-gray-600 font-medium">
              {getTotalUnread()} unread messages across {chats.length} chats
            </p>
          </div>
          <button className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105 touch-manipulation">
            <Edit className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm">
          {[
            { id: 'all', label: 'All', icon: MessageCircle },
            { id: 'personal', label: 'Personal', icon: Users },
            { id: 'groups', label: 'Groups', icon: Users },
            { id: 'unread', label: 'Unread', icon: MessageCircle }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveFilter(id)}
              className={`flex-1 flex items-center justify-center space-x-1 px-3 py-3 rounded-lg text-sm font-bold transition-all duration-200 touch-manipulation ${
                activeFilter === id
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100 active:scale-95'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-4 border-b bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center space-x-3 cursor-pointer hover:bg-white/50 rounded-xl p-2 transition-all touch-manipulation">
          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-gray-800">My Status</p>
            <p className="text-sm text-gray-500">Tap to add status update</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-sm"></div>
            <span className="text-xs text-gray-600 font-medium">Active</span>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {pinnedChats.length > 0 && (
          <div>
            <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-blue-50 border-b">
              <div className="flex items-center space-x-2">
                <Pin className="w-4 h-4 text-purple-500" />
                <h3 className="text-sm font-bold text-gray-700">Pinned</h3>
                <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full font-bold">
                  {pinnedChats.length}
                </span>
              </div>
            </div>
            {pinnedChats.map(renderChat)}
          </div>
        )}
        
        {regularChats.length > 0 && (
          <div>
            {pinnedChats.length > 0 && (
              <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-blue-50 border-b">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4 text-gray-500" />
                  <h3 className="text-sm font-bold text-gray-700">All Chats</h3>
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full font-bold">
                    {regularChats.length}
                  </span>
                </div>
              </div>
            )}
            {regularChats.map(renderChat)}
          </div>
        )}

        {filteredChats.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <MessageCircle className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-xl font-bold">No chats found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Enhanced Floating Action Button */}
      <div className="absolute bottom-24 right-4 flex flex-col space-y-3">
        <button className="w-14 h-14 bg-gradient-to-r from-green-500 to-teal-500 rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-200 hover:scale-110 touch-manipulation active:scale-95">
          <Users className="w-6 h-6 text-white" />
        </button>
        <button className="w-16 h-16 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-200 hover:scale-110 touch-manipulation active:scale-95">
          <Plus className="w-7 h-7 text-white" />
        </button>
      </div>
    </div>
  );
};

export default ChatList;
