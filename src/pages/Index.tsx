
import React, { useState } from 'react';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';
import ContactList from '../components/ContactList';
import ProfilePanel from '../components/ProfilePanel';
import SettingsPanel from '../components/SettingsPanel';
import StatusPanel from '../components/StatusPanel';
import CallsPanel from '../components/CallsPanel';
import { MessageSquare, Users, Settings, User, Phone, Camera, Zap } from 'lucide-react';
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
    const counts = {
      chats: 42,
      status: 8,
      calls: 3
    };
    return counts[viewId as keyof typeof counts] || 0;
  };

  const handleViewChange = (viewId: string) => {
    setActiveView(viewId);
    setSelectedChat(null); // Clear selected chat when switching views
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex flex-col">
      {/* Enhanced Header with v4.0 branding */}
      <div className="bg-white shadow-xl border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ConnectWave
            </h1>
            <p className="text-xs text-gray-500 font-medium">v4.0 • Ultra Edition</p>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
            <span className="text-sm font-medium text-gray-700">Online</span>
          </div>
          <div className="text-right bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl px-4 py-2">
            <p className="text-xs text-gray-500 font-medium">Total Unread</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {getUnreadCount('chats')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderMainContent()}
      </div>

      {/* Enhanced Bottom Navigation with better touch targets */}
      <div className="bg-white border-t shadow-2xl px-2 py-2">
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
              onClick={() => handleViewChange(id)}
              className={`relative flex flex-col items-center space-y-1 p-4 rounded-2xl transition-all duration-300 touch-manipulation ${
                activeView === id
                  ? 'text-white bg-gradient-to-t from-purple-500 to-blue-500 shadow-lg transform scale-110'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gradient-to-t hover:from-gray-50 hover:to-purple-50 active:scale-95'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-semibold">{label}</span>
              {badge && badge > 0 && (
                <div className="absolute -top-1 -right-1 min-w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center px-1 shadow-lg">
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
