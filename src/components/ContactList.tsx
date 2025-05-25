
import React, { useState } from 'react';
import { Search, Plus, Users, Phone, MessageSquare, Video } from 'lucide-react';
import { Chat } from '../types/Message';
import ContactInfoDialog from './ContactInfoDialog';
import CompactBottomSheet from './CompactBottomSheet';
import CompactAddContact from './CompactAddContact';
import CompactCreateGroup from './CompactCreateGroup';
import { ScrollArea } from './ui/scroll-area';
import { useCallContext } from '../App';

interface ContactListProps {
  onSelectChat: (chat: Chat) => void;
}

const ContactList: React.FC<ContactListProps> = ({ onSelectChat }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState<Chat | null>(null);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [showAddContactSheet, setShowAddContactSheet] = useState(false);
  const [showNewGroupSheet, setShowNewGroupSheet] = useState(false);
  
  const { setIsInCall } = useCallContext();

  const contacts = [
    { 
      id: 1, 
      name: 'Sarah Wilson', 
      phone: '+1 234 567 8901', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 2, 
      name: 'Alex Chen', 
      phone: '+1 234 567 8902', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 3, 
      name: 'Mom', 
      phone: '+1 234 567 8903', 
      online: false, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 4, 
      name: 'John Smith', 
      phone: '+1 234 567 8904', 
      online: false, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 5, 
      name: 'Emma Davis', 
      phone: '+1 234 567 8905', 
      online: true, 
      avatar: '/placeholder.svg',
      lastMessage: '',
      time: '',
      unread: 0
    },
    { 
      id: 6, 
      name: 'Mike Johnson', 
      phone: '+1 234 567 8906', 
      online: false, 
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

  const handleAddContact = () => {
    console.log('Opening add contact dialog');
    setShowAddContactSheet(true);
  };

  const handleNewGroup = () => {
    console.log('Opening new group dialog');
    setShowNewGroupSheet(true);
  };

  const handleCall = (contact: Chat, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Starting voice call with:', contact.name);
    setIsInCall(true);
    // TODO: Implement call functionality
  };

  const handleVideoCall = (contact: Chat, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Starting video call with:', contact.name);
    setIsInCall(true);
    // TODO: Implement video call functionality
  };

  const handleMessage = (contact: Chat, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Opening chat with:', contact.name);
    onSelectChat(contact);
  };

  const handleContactClick = (contact: Chat) => {
    setSelectedContact(contact);
    setShowContactInfo(true);
  };

  const handleContactInfoAction = (action: string) => {
    console.log(`Contact info action: ${action} for`, selectedContact?.name);
    setShowContactInfo(false);
  };

  return (
    <>
      <div className="h-full flex flex-col bg-white">
        {/* Search Bar */}
        <div className="p-4 border-b sticky top-0 bg-white z-10">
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
        <div className="p-4 border-b bg-gray-50 sticky top-16 z-10">
          <div className="flex space-x-4">
            <button 
              onClick={handleAddContact}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              <span>Add Contact</span>
            </button>
            <button 
              onClick={handleNewGroup}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:shadow-md transition-all duration-200"
            >
              <Users className="w-5 h-5" />
              <span>New Group</span>
            </button>
          </div>
        </div>

        {/* Contact List */}
        <ScrollArea className="flex-1">
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
              {filteredContacts.length} Contacts
            </h3>
          </div>
          
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100"
              onClick={() => handleContactClick(contact)}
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
                <button 
                  onClick={(e) => handleCall(contact, e)}
                  className="group relative p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                  title="Call"
                >
                  <Phone className="w-5 h-5" />
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    Call
                  </div>
                </button>
                <button 
                  onClick={(e) => handleVideoCall(contact, e)}
                  className="group relative p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors"
                  title="Video call"
                >
                  <Video className="w-5 h-5" />
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    Video Call
                  </div>
                </button>
                <button 
                  onClick={(e) => handleMessage(contact, e)}
                  className="group relative p-2 text-purple-500 hover:bg-purple-50 rounded-full transition-colors"
                  title="Message"
                >
                  <MessageSquare className="w-5 h-5" />
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    Message
                  </div>
                </button>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Contact Info Dialog */}
      {selectedContact && (
        <ContactInfoDialog
          isOpen={showContactInfo}
          onClose={() => setShowContactInfo(false)}
          chat={selectedContact}
          onCall={() => handleContactInfoAction('call')}
          onVideoCall={() => handleContactInfoAction('videoCall')}
          onMessage={() => handleContactInfoAction('message')}
          onMute={() => handleContactInfoAction('mute')}
          onBlock={() => handleContactInfoAction('block')}
          onDelete={() => handleContactInfoAction('delete')}
        />
      )}

      {/* Compact Bottom Sheets */}
      <CompactBottomSheet
        isOpen={showAddContactSheet}
        onClose={() => setShowAddContactSheet(false)}
        title="Add Contact"
        height="md"
      >
        <CompactAddContact />
      </CompactBottomSheet>

      <CompactBottomSheet
        isOpen={showNewGroupSheet}
        onClose={() => setShowNewGroupSheet(false)}
        title="Create Group"
        height="lg"
      >
        <CompactCreateGroup />
      </CompactBottomSheet>
    </>
  );
};

export default ContactList;
