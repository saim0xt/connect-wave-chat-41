
import React, { useState } from 'react';
import { Search, Check, Megaphone } from 'lucide-react';

const CompactNewBroadcast: React.FC = () => {
  const [broadcastName, setBroadcastName] = useState('');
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

  const handleCreateBroadcast = () => {
    console.log('Creating broadcast:', { broadcastName, selectedContacts });
    // TODO: Implement broadcast creation logic
  };

  return (
    <div className="p-4 space-y-4">
      {/* Info Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Megaphone className="w-4 h-4 text-green-600" />
          <p className="text-sm text-green-700">
            Broadcast messages are sent to multiple recipients without revealing each other's identity.
          </p>
        </div>
      </div>

      {/* Broadcast Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Broadcast List Name</label>
        <input
          type="text"
          value={broadcastName}
          onChange={(e) => setBroadcastName(e.target.value)}
          placeholder="Enter broadcast list name..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Search Contacts */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Add Recipients</label>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Selected Count */}
      {selectedContacts.length > 0 && (
        <div className="text-sm text-green-600 font-medium">
          {selectedContacts.length} recipient{selectedContacts.length !== 1 ? 's' : ''} selected
        </div>
      )}

      {/* Contact List */}
      <div className="max-h-64 overflow-y-auto space-y-2">
        {filteredContacts.map((contact) => (
          <div
            key={contact.id}
            onClick={() => toggleContact(contact.id)}
            className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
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
                ? 'bg-green-500 border-green-500'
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
        onClick={handleCreateBroadcast}
        disabled={!broadcastName.trim() || selectedContacts.length === 0}
        className="w-full py-3 bg-green-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-green-600 transition-colors"
      >
        Create Broadcast List ({selectedContacts.length})
      </button>
    </div>
  );
};

export default CompactNewBroadcast;
