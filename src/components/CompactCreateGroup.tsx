
import React, { useState } from 'react';
import { Search, Plus, Users, Check } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const CompactCreateGroup: React.FC = () => {
  const [groupName, setGroupName] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const contacts = [
    { id: 1, name: 'Sarah Wilson', phone: '+1 234 567 8901', online: true },
    { id: 2, name: 'Alex Chen', phone: '+1 234 567 8902', online: true },
    { id: 3, name: 'Emma Davis', phone: '+1 234 567 8903', online: false },
    { id: 4, name: 'Mike Johnson', phone: '+1 234 567 8904', online: true },
    { id: 5, name: 'Lisa Brown', phone: '+1 234 567 8905', online: false },
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleContact = (contactId: number) => {
    setSelectedContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleCreateGroup = () => {
    console.log('Creating group:', { groupName, selectedContacts });
    // TODO: Implement group creation logic
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Group Name */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm pb-2 z-10">
          <label className="block text-sm font-medium text-gray-700 mb-2">Group Name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Search Contacts */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Add Participants</label>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Selected Count */}
        {selectedContacts.length > 0 && (
          <div className="text-sm text-blue-600 font-medium sticky top-20 bg-white/95 backdrop-blur-sm py-1 z-10">
            {selectedContacts.length} participant{selectedContacts.length !== 1 ? 's' : ''} selected
          </div>
        )}

        {/* Contact List */}
        <div className="space-y-2">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => toggleContact(contact.id)}
              className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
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
              
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                selectedContacts.includes(contact.id)
                  ? 'bg-blue-500 border-blue-500'
                  : 'border-gray-300'
              }`}>
                {selectedContacts.includes(contact.id) && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Create Button */}
        <button
          onClick={handleCreateGroup}
          disabled={!groupName.trim() || selectedContacts.length === 0}
          className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors sticky bottom-0 bg-white/95 backdrop-blur-sm"
        >
          Create Group ({selectedContacts.length})
        </button>
      </div>
    </ScrollArea>
  );
};

export default CompactCreateGroup;
