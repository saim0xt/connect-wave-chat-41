
import React, { useState } from 'react';
import { Search, Star, MessageSquare, Calendar } from 'lucide-react';

const CompactStarredMessages: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const starredMessages = [
    {
      id: 1,
      content: "Don't forget about the meeting tomorrow at 3 PM!",
      sender: 'Sarah Wilson',
      chat: 'Sarah Wilson',
      date: '2024-01-15',
      time: '14:30',
      type: 'text'
    },
    {
      id: 2,
      content: "Check out this amazing sunset photo! 🌅",
      sender: 'Alex Chen',
      chat: 'Family Group',
      date: '2024-01-14',
      time: '18:45',
      type: 'image'
    },
    {
      id: 3,
      content: "The project proposal looks great. Let's discuss it in our next call.",
      sender: 'Mike Johnson',
      chat: 'Work Team',
      date: '2024-01-13',
      time: '11:20',
      type: 'text'
    },
    {
      id: 4,
      content: "Happy birthday! 🎉🎂 Hope you have a wonderful day!",
      sender: 'Mom',
      chat: 'Mom',
      date: '2024-01-12',
      time: '08:00',
      type: 'text'
    }
  ];

  const filteredMessages = starredMessages.filter(message =>
    message.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.chat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMessageClick = (message: any) => {
    console.log('Opening starred message:', message);
    // TODO: Navigate to the original message in chat
  };

  const handleUnstar = (messageId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Unstarring message:', messageId);
    // TODO: Implement unstar functionality
  };

  return (
    <div className="p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search starred messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
      </div>

      {/* Message Count */}
      <div className="text-sm text-gray-600">
        {filteredMessages.length} starred message{filteredMessages.length !== 1 ? 's' : ''}
      </div>

      {/* Messages List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-500">
            <Star className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">No starred messages found</p>
          </div>
        ) : (
          filteredMessages.map((message) => (
            <div
              key={message.id}
              onClick={() => handleMessageClick(message)}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2 min-w-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xs">
                      {message.sender.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{message.sender}</p>
                    <p className="text-xs text-gray-600">in {message.chat}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => handleUnstar(message.id, e)}
                  className="p-1 text-yellow-500 hover:bg-yellow-50 rounded-full transition-colors"
                >
                  <Star className="w-4 h-4 fill-current" />
                </button>
              </div>
              
              <div className="mb-2">
                <p className="text-sm text-gray-800 line-clamp-2">{message.content}</p>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{message.date}</span>
                </div>
                <span>{message.time}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CompactStarredMessages;
