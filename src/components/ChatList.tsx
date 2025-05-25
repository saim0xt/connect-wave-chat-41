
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
      unread: 3,
      isGroup: true,
      avatar: '/placeholder.svg',
      pinned: false,
      muted: false,
      participants: ['Mike', 'Anna', 'Ben', 'You'],
      description: 'Computer Science Study Group'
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

  const renderChat = (chat: Chat) => (
    <div
      key={chat.id}
      onClick={() => onSelectChat(chat)}
      className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 group"
    >
      <div className="relative">
        <div className="w-14 h-14 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
          <span className="text-white font-medium">
            {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </span>
        </div>
        {chat.online && !chat.isGroup && (
          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
        )}
        {chat.isGroup && (
          <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
            <Users className="w-3 h-3 text-white" />
          </div>
        )}
        {chat.muted && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white">
            <span className="text-white text-xs">🔇</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="font-medium text-gray-900 truncate">{chat.name}</h3>
            {chat.pinned && <Pin className="w-4 h-4 text-blue-500" />}
            {chat.isGroup && (
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                {chat.participants?.length} members
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs text-gray-500">{chat.time}</span>
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded">
              <MoreVertical className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
        {chat.isGroup && chat.description && (
          <p className="text-xs text-gray-400 truncate">{chat.description}</p>
        )}
      </div>
      
      <div className="flex flex-col items-end space-y-1">
        {chat.unread > 0 && (
          <div className={`min-w-6 h-6 ${chat.muted ? 'bg-gray-400' : 'bg-blue-500'} rounded-full flex items-center justify-center`}>
            <span className="text-xs text-white font-medium">
              {chat.unread > 99 ? '99+' : chat.unread}
            </span>
          </div>
        )}
        <div className="flex space-x-1">
          <button className="opacity-0 group-hover:opacity-100 p-1 text-green-500 hover:bg-green-50 rounded">
            <Phone className="w-4 h-4" />
          </button>
          <button className="opacity-0 group-hover:opacity-100 p-1 text-blue-500 hover:bg-blue-50 rounded">
            <Video className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Enhanced Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Chats</h1>
            <p className="text-sm text-gray-600">
              {getTotalUnread()} unread messages
            </p>
          </div>
          <button className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
            <Edit className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-white rounded-lg p-1">
          {[
            { id: 'all', label: 'All', icon: MessageCircle },
            { id: 'personal', label: 'Personal', icon: Users },
            { id: 'groups', label: 'Groups', icon: Users },
            { id: 'unread', label: 'Unread', icon: MessageCircle }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveFilter(id)}
              className={`flex-1 flex items-center justify-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeFilter === id
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-3 border-b bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-md">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-800">My Status</p>
            <p className="text-sm text-gray-500">Tap to add status update</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-600">Active</span>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {pinnedChats.length > 0 && (
          <div>
            <div className="px-4 py-3 bg-gray-100 border-b">
              <div className="flex items-center space-x-2">
                <Pin className="w-4 h-4 text-blue-500" />
                <h3 className="text-sm font-medium text-gray-700">Pinned</h3>
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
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
              <div className="px-4 py-3 bg-gray-100 border-b">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4 text-gray-500" />
                  <h3 className="text-sm font-medium text-gray-700">All Chats</h3>
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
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
            <MessageCircle className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-lg font-medium">No chats found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Enhanced Floating Action Button */}
      <div className="absolute bottom-24 right-4 flex flex-col space-y-3">
        <button className="w-12 h-12 bg-green-500 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 hover:scale-105">
          <Users className="w-5 h-5 text-white" />
        </button>
        <button className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 hover:scale-105">
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default ChatList;
