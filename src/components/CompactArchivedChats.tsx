
import React, { useState } from 'react';
import { Search, Archive, MessageSquare, MoreVertical, Trash2, ArchiveRestore } from 'lucide-react';

const CompactArchivedChats: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const archivedChats = [
    {
      id: 1,
      name: 'Old Work Project',
      lastMessage: 'Project completed successfully!',
      time: '2 weeks ago',
      unread: 0,
      isGroup: true,
      archivedDate: '2024-01-01'
    },
    {
      id: 2,
      name: 'John Doe',
      lastMessage: 'Thanks for everything!',
      time: '1 month ago',
      unread: 0,
      isGroup: false,
      archivedDate: '2023-12-15'
    },
    {
      id: 3,
      name: 'Study Group 2023',
      lastMessage: 'Good luck with finals everyone!',
      time: '3 months ago',
      unread: 0,
      isGroup: true,
      archivedDate: '2023-11-30'
    }
  ];

  const filteredChats = archivedChats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChatClick = (chat: any) => {
    console.log('Opening archived chat:', chat);
    // TODO: Navigate to the archived chat
  };

  const handleUnarchive = (chatId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Unarchiving chat:', chatId);
    // TODO: Implement unarchive functionality
  };

  const handleDelete = (chatId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Deleting archived chat:', chatId);
    // TODO: Implement delete functionality
  };

  return (
    <div className="p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search archived chats..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
      </div>

      {/* Info Banner */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Archive className="w-4 h-4 text-gray-600" />
          <p className="text-sm text-gray-700">
            Archived chats are hidden from your main chat list but can be restored anytime.
          </p>
        </div>
      </div>

      {/* Chat Count */}
      <div className="text-sm text-gray-600">
        {filteredChats.length} archived chat{filteredChats.length !== 1 ? 's' : ''}
      </div>

      {/* Archived Chats List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-500">
            <Archive className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">No archived chats found</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatClick(chat)}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  {chat.isGroup && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white">
                      <MessageSquare className="w-2 h-2 text-white" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-gray-900 truncate text-sm">{chat.name}</h3>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                  <p className="text-xs text-gray-400">Archived on {chat.archivedDate}</p>
                </div>
                
                <div className="flex space-x-1">
                  <button
                    onClick={(e) => handleUnarchive(chat.id, e)}
                    className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                    title="Unarchive"
                  >
                    <ArchiveRestore className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(chat.id, e)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CompactArchivedChats;
