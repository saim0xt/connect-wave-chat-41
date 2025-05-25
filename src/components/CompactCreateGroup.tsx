
import React, { useState } from 'react';
import { Users, Camera, Plus, X } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const CompactCreateGroup: React.FC = () => {
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);

  const contacts = [
    { id: 1, name: 'Sarah Wilson', phone: '+1 234 567 8901', online: true },
    { id: 2, name: 'Alex Chen', phone: '+1 234 567 8902', online: true },
    { id: 3, name: 'Emma Davis', phone: '+1 234 567 8903', online: false },
    { id: 4, name: 'Mike Johnson', phone: '+1 234 567 8904', online: true },
    { id: 5, name: 'Lisa Brown', phone: '+1 234 567 8905', online: false },
    { id: 6, name: 'David Wilson', phone: '+1 234 567 8906', online: true },
  ];

  const toggleContact = (contactId: number) => {
    setSelectedContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleCreateGroup = () => {
    console.log('Creating group:', {
      groupName,
      groupDescription,
      selectedContacts
    });
    // TODO: Implement group creation logic
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Info Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-green-600" />
            <p className="text-sm text-green-700">
              Select contacts to create a group chat.
            </p>
          </div>
        </div>

        {/* Group Photo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mb-2">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <button className="text-sm text-blue-600 font-medium">Add Group Photo</button>
        </div>

        {/* Group Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Group Name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Group Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
          <textarea
            value={groupDescription}
            onChange={(e) => setGroupDescription(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            placeholder="Describe the group purpose..."
          />
        </div>

        {/* Selected Contacts Count */}
        {selectedContacts.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <p className="text-sm text-blue-700 text-center">
              {selectedContacts.length} contact{selectedContacts.length > 1 ? 's' : ''} selected
            </p>
          </div>
        )}

        {/* Contact Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Select Contacts</label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => toggleContact(contact.id)}
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedContacts.includes(contact.id) 
                    ? 'bg-green-50 border-2 border-green-200' 
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  {contact.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate text-sm">{contact.name}</h4>
                  <p className="text-xs text-gray-600 truncate">{contact.phone}</p>
                </div>
                
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedContacts.includes(contact.id)
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300'
                }`}>
                  {selectedContacts.includes(contact.id) && (
                    <Plus className="w-3 h-3 text-white rotate-45" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Create Button */}
        <button
          onClick={handleCreateGroup}
          disabled={!groupName.trim() || selectedContacts.length === 0}
          className="w-full py-3 bg-green-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-green-600 transition-colors"
        >
          Create Group ({selectedContacts.length} members)
        </button>
      </div>
    </ScrollArea>
  );
};

export default CompactCreateGroup;
