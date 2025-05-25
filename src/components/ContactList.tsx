
import React, { useState } from 'react';
import { Search, Plus, Users } from 'lucide-react';

const ContactList = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const contacts = [
    { id: 1, name: 'Sarah Wilson', phone: '+1 234 567 8901', online: true, avatar: '/placeholder.svg' },
    { id: 2, name: 'Alex Chen', phone: '+1 234 567 8902', online: true, avatar: '/placeholder.svg' },
    { id: 3, name: 'Mom', phone: '+1 234 567 8903', online: false, avatar: '/placeholder.svg' },
    { id: 4, name: 'John Smith', phone: '+1 234 567 8904', online: false, avatar: '/placeholder.svg' },
    { id: 5, name: 'Emma Davis', phone: '+1 234 567 8905', online: true, avatar: '/placeholder.svg' },
    { id: 6, name: 'Mike Johnson', phone: '+1 234 567 8906', online: false, avatar: '/placeholder.svg' },
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Search Bar */}
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-md transition-all duration-200">
            <Plus className="w-5 h-5" />
            <span>Add Contact</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:shadow-md transition-all duration-200">
            <Users className="w-5 h-5" />
            <span>New Group</span>
          </button>
        </div>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
            {filteredContacts.length} Contacts
          </h3>
        </div>
        
        {filteredContacts.map((contact) => (
          <div
            key={contact.id}
            className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              {contact.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
              <p className="text-sm text-gray-600 truncate">{contact.phone}</p>
              <p className="text-xs text-gray-500">
                {contact.online ? 'Online' : 'Last seen recently'}
              </p>
            </div>
            
            <div className="flex space-x-2">
              <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </button>
              <button className="p-2 text-green-500 hover:bg-green-50 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
