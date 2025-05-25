
import React, { useState } from 'react';
import { Search, X, Phone, Video, MessageSquare, Users } from 'lucide-react';
import { Chat } from '../types/Message';

interface NewChatDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChat: (chat: Chat) => void;
}

const NewChatDialog: React.FC<NewChatDialogProps> = ({ isOpen, onClose, onSelectChat }) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">New Chat</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              autoFocus
            />
          </div>
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto max-h-96">
          {filteredContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <Users className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-lg font-medium">No contacts found</p>
              <p className="text-sm">Try adjusting your search</p>
            </div>
          ) : (
            <div className="p-2">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => handleContactSelect(contact)}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </span>
                    </div>
                    {contact.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
                    <p className="text-sm text-gray-600 truncate">{contact.phone}</p>
                    <p className="text-xs text-gray-500">
                      {contact.online ? 'Online' : 'Last seen recently'}
                    </p>
                  </div>
                  
                  <div className="flex space-x-1">
                    <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-purple-500 hover:bg-purple-50 rounded-full transition-colors">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewChatDialog;
