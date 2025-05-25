
import React from 'react';
import { X, User, Phone, Video, MessageSquare, Settings, Shield } from 'lucide-react';

interface ContactProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactProfileDialog: React.FC<ContactProfileDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const suggestedContacts = [
    { id: 1, name: 'John Smith', mutualFriends: 12, avatar: '/placeholder.svg' },
    { id: 2, name: 'Lisa Johnson', mutualFriends: 8, avatar: '/placeholder.svg' },
    { id: 3, name: 'David Brown', mutualFriends: 15, avatar: '/placeholder.svg' },
    { id: 4, name: 'Anna Wilson', mutualFriends: 6, avatar: '/placeholder.svg' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">People You May Know</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Current User Profile */}
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900">You</h3>
              <p className="text-sm text-gray-600">+1 234 567 8900</p>
              <p className="text-xs text-green-600 font-medium">Active now</p>
            </div>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Suggested Contacts */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-4 flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Suggested Contacts</span>
            </h3>
            
            <div className="space-y-3">
              {suggestedContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">{contact.name}</h3>
                    <p className="text-sm text-gray-600">{contact.mutualFriends} mutual friends</p>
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
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex space-x-2">
            <button className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
              Invite Friends
            </button>
            <button className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors">
              Privacy Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactProfileDialog;
