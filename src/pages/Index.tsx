
import React, { useState } from 'react';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';
import ContactList from '../components/ContactList';
import ProfilePanel from '../components/ProfilePanel';
import SettingsPanel from '../components/SettingsPanel';
import StatusPanel from '../components/StatusPanel';
import CallsPanel from '../components/CallsPanel';
import { MessageSquare, Users, Settings, User, Phone, Camera } from 'lucide-react';
import { Chat } from '../types/Message';

const Index = () => {
  const [activeView, setActiveView] = useState('chats');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);

  const renderMainContent = () => {
    switch (activeView) {
      case 'chats':
        return selectedChat ? (
          <ChatWindow chat={selectedChat} onBack={() => setSelectedChat(null)} />
        ) : (
          <ChatList onSelectChat={setSelectedChat} />
        );
      case 'status':
        return <StatusPanel />;
      case 'calls':
        return <CallsPanel />;
      case 'contacts':
        return <ContactList />;
      case 'profile':
        return <ProfilePanel />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <ChatList onSelectChat={setSelectedChat} />;
    }
  };

  const getUnreadCount = (viewId: string) => {
    // This would normally come from your state management
    const counts = {
      chats: 28,
      status: 5,
      calls: 2
    };
    return counts[viewId as keyof typeof counts] || 0;
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Enhanced Header */}
      <div className="bg-white shadow-lg border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">ConnectWave</h1>
            <p className="text-xs text-gray-500">v3.0 • Enhanced Edition</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Online</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Total Unread</p>
            <p className="text-lg font-bold text-blue-600">{getUnreadCount('chats')}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderMainContent()}
      </div>

      {/* Enhanced Bottom Navigation */}
      <div className="bg-white border-t shadow-lg px-2 py-1">
        <div className="flex justify-around items-center">
          {[
            { id: 'chats', icon: MessageSquare, label: 'Chats', badge: getUnreadCount('chats') },
            { id: 'status', icon: Camera, label: 'Status', badge: getUnreadCount('status') },
            { id: 'calls', icon: Phone, label: 'Calls', badge: getUnreadCount('calls') },
            { id: 'contacts', icon: Users, label: 'Contacts' },
            { id: 'settings', icon: Settings, label: 'Settings' }
          ].map(({ id, icon: Icon, label, badge }) => (
            <button
              key={id}
              onClick={() => setActiveView(id)}
              className={`relative flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-300 ${
                activeView === id
                  ? 'text-blue-600 bg-gradient-to-t from-blue-50 to-indigo-50 shadow-inner transform scale-105'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{label}</span>
              {badge && badge > 0 && (
                <div className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 rounded-full flex items-center justify-center px-1">
                  <span className="text-xs text-white font-bold">
                    {badge > 99 ? '99+' : badge}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
