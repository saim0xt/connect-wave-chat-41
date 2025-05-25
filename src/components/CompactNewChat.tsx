
import React, { useState } from 'react';
import { Search, Phone, Video, MessageSquare, Users } from 'lucide-react';
import { Chat } from '../types/Message';
import { ScrollArea } from './ui/scroll-area';

interface CompactNewChatProps {
  onSelectChat: (chat: Chat) => void;
}

const CompactNewChat: React.FC<CompactNewChatProps> = ({ onSelectChat }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const contacts = [
    { 
      id: 10, 
      name: 'Sarah Wilson', 
      phone: '+1 234 567 8901', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 11, 
      name: 'Alex Chen', 
      phone: '+1 234 567 8902', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 12, 
      name: 'Emma Davis', 
      phone: '+1 234 567 8903', 
      online: false, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 13, 
      name: 'Mike Johnson', 
      phone: '+1 234 567 8904', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  const handleContactSelect = (contact: any) => {
    const chat: Chat = {
      ...contact,
      lastMessage: '',
      time: 'now',
      unread: 0
    };
    onSelectChat(chat);
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            autoFocus
          />
        </div>

        {/* Contact List */}
        <div className="space-y-2">
          {filteredContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-gray-500">
              <Users className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-sm">No contacts found</p>
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => handleContactSelect(contact)}
                className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  {contact.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate text-sm">{contact.name}</h4>
                  <p className="text-xs text-gray-600 truncate">{contact.phone}</p>
                </div>
                
                <div className="flex space-x-1">
                  <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-full transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 text-green-500 hover:bg-green-50 rounded-full transition-colors">
                    <Video className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 text-purple-500 hover:bg-purple-50 rounded-full transition-colors">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </ScrollArea>
  );
};

export default CompactNewChat;
