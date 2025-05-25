
import React, { useState } from 'react';
import { Search, Camera, Edit } from 'lucide-react';

const ChatList = ({ onSelectChat }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Sarah Wilson',
      lastMessage: 'Hey! How are you doing?',
      time: '10:30',
      unread: 2,
      online: true,
      avatar: '/placeholder.svg'
    },
    {
      id: 2,
      name: 'Team Project',
      lastMessage: 'John: Let\'s meet tomorrow at 3 PM',
      time: '09:45',
      unread: 0,
      isGroup: true,
      avatar: '/placeholder.svg'
    },
    {
      id: 3,
      name: 'Mom',
      lastMessage: 'Don\'t forget to call grandma!',
      time: 'Yesterday',
      unread: 0,
      online: false,
      avatar: '/placeholder.svg'
    },
    {
      id: 4,
      name: 'Alex Chen',
      lastMessage: 'Thanks for the help! 👍',
      time: 'Yesterday',
      unread: 0,
      online: true,
      avatar: '/placeholder.svg'
    },
    {
      id: 5,
      name: 'Book Club',
      lastMessage: 'Emma: Next book suggestions?',
      time: 'Tuesday',
      unread: 5,
      isGroup: true,
      avatar: '/placeholder.svg'
    }
  ];

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Search Bar */}
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-3 border-b bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-medium text-gray-800">My Status</p>
            <p className="text-sm text-gray-500">Tap to add status update</p>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat)}
            className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              {chat.online && !chat.isGroup && (
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900 truncate">{chat.name}</h3>
                <span className="text-xs text-gray-500">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>
            
            {chat.unread > 0 && (
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-medium">{chat.unread}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-20 right-4">
        <button className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 hover:scale-105">
          <Edit className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default ChatList;
