
import React, { useState } from 'react';
import { UserPlus, Phone, User, Check } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const CompactAddContact: React.FC = () => {
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: ''
  });

  const handleAddContact = () => {
    console.log('Adding contact:', contactInfo);
    // TODO: Implement add contact logic
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sticky top-0 z-10 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <UserPlus className="w-4 h-4 text-blue-600" />
            <p className="text-sm text-blue-700">
              Add a new contact by entering their phone number.
            </p>
          </div>
        </div>

        {/* Contact Avatar */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-2">
            <User className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            value={contactInfo.name}
            onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
            placeholder="Enter contact name..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Phone Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="tel"
              value={contactInfo.phone}
              onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddContact}
          disabled={!contactInfo.name.trim() || !contactInfo.phone.trim()}
          className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 sticky bottom-0 bg-white/95 backdrop-blur-sm"
        >
          <Check className="w-4 h-4" />
          <span>Add Contact</span>
        </button>
      </div>
    </ScrollArea>
  );
};

export default CompactAddContact;
