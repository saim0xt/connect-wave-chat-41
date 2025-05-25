
import React, { useState } from 'react';
import { Search, Plus, MoreVertical, Phone, Video, MessageSquare } from 'lucide-react';
import { Chat } from '../types/Message';

interface ContactListProps {
  onSelectContact?: (chat: Chat) => void;
}

const ContactList: React.FC<ContactListProps> = ({ onSelectContact }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const contacts: Chat[] = [
    {
      id: '1',
      name: 'Alice Johnson',
      lastMessage: 'Available for calls',
      time: 'Online',
      unread: 0,
      online: true
    },
    {
      id: '2',
      name: 'Bob Smith',
      lastMessage: 'Software Engineer',
      time: '2h ago',
      unread: 0,
      online: false
    },
    {
      id: '3',
      name: 'Carol Davis',
      lastMessage: 'Product Manager',
      time: 'Online',
      unread: 0,
      online: true
    },
    {
      id: '4',
      name: 'David Wilson',
      lastMessage: 'Designer',
      time: '5h ago',
      unread: 0,
      online: false
    },
    {
      id: '5',
      name: 'Eva Brown',
      lastMessage: 'Marketing Lead',
      time: 'Online',
      unread: 0,
      online: true
    }
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleContactAction = (contact: Chat, action: 'message' | 'call' | 'video') => {
    console.log(`${action} action for:`, contact.name);
    if (action === 'message') {
      onSelectContact?.(contact);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Contacts</h2>
          <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-full transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-full border-none outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto">
        {filteredContacts.length > 0 ? (
          <div className="space-y-1">
            {filteredContacts.map((contact) => (
              <div key={contact.id} className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  {contact.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                {/* Contact Info */}
                <div 
                  className="flex-1 ml-3 min-w-0 cursor-pointer"
                  onClick={() => onSelectContact?.(contact)}
                >
                  <h3 className="font-medium truncate">{contact.name}</h3>
                  <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center space-x-1 flex-shrink-0">
                  <button 
                    onClick={() => handleContactAction(contact, 'message')}
                    className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleContactAction(contact, 'call')}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleContactAction(contact, 'video')}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <MessageSquare className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">No contacts found</h3>
            <p className="text-sm text-gray-400">
              {searchTerm ? 'Try adjusting your search' : 'Add contacts to start messaging'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactList;
