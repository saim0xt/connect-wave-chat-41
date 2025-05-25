
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MessageSquare, Users, Phone, Settings, Plus } from 'lucide-react';
import ChatList from './components/ChatList';
import ContactList from './components/ContactList';
import CallsPanel from './components/CallsPanel';
import SettingsPanel from './components/SettingsPanel';
import ChatWindow from './components/ChatWindow';
import EnhancedChatWindow from './components/EnhancedChatWindow';
import { Chat } from './types/Message';

function App() {
  const [activeTab, setActiveTab] = useState<'chats' | 'contacts' | 'calls' | 'settings'>('chats');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [showEnhancedChat, setShowEnhancedChat] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);

  const handleChatSelect = (chat: Chat) => {
    setSelectedChat(chat);
  };

  const handleBackToList = () => {
    setSelectedChat(null);
    setShowEnhancedChat(false);
  };

  const handleCallStart = () => {
    setIsCallActive(true);
  };

  const handleCallEnd = () => {
    setIsCallActive(false);
  };

  // Don't render bottom tabs during calls
  const renderBottomTabs = () => {
    if (isCallActive) return null;

    return (
      <div className="bg-white border-t flex">
        <button
          onClick={() => setActiveTab('chats')}
          className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${
            activeTab === 'chats' ? 'text-purple-600 bg-purple-50' : 'text-gray-500'
          }`}
        >
          <MessageSquare className="w-6 h-6" />
          <span className="text-xs font-medium">Chats</span>
        </button>
        <button
          onClick={() => setActiveTab('contacts')}
          className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${
            activeTab === 'contacts' ? 'text-purple-600 bg-purple-50' : 'text-gray-500'
          }`}
        >
          <Users className="w-6 h-6" />
          <span className="text-xs font-medium">Contacts</span>
        </button>
        <button
          onClick={() => setActiveTab('calls')}
          className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${
            activeTab === 'calls' ? 'text-purple-600 bg-purple-50' : 'text-gray-500'
          }`}
        >
          <Phone className="w-6 h-6" />
          <span className="text-xs font-medium">Calls</span>
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${
            activeTab === 'settings' ? 'text-purple-600 bg-purple-50' : 'text-gray-500'
          }`}
        >
          <Settings className="w-6 h-6" />
          <span className="text-xs font-medium">Settings</span>
        </button>
      </div>
    );
  };

  const renderContent = () => {
    if (selectedChat) {
      if (showEnhancedChat) {
        return (
          <EnhancedChatWindow
            chat={selectedChat}
            onBack={handleBackToList}
            onCallStart={handleCallStart}
            onCallEnd={handleCallEnd}
          />
        );
      } else {
        return (
          <ChatWindow
            chat={selectedChat}
            onBack={handleBackToList}
            onCallStart={handleCallStart}
            onCallEnd={handleCallEnd}
          />
        );
      }
    }

    switch (activeTab) {
      case 'chats':
        return <ChatList onChatSelect={handleChatSelect} />;
      case 'contacts':
        return <ContactList onContactSelect={handleChatSelect} />;
      case 'calls':
        return (
          <CallsPanel
            onCallStart={handleCallStart}
            onCallEnd={handleCallEnd}
          />
        );
      case 'settings':
        return <SettingsPanel />;
      default:
        return <ChatList onChatSelect={handleChatSelect} />;
    }
  };

  return (
    <Router>
      <div className="h-screen flex flex-col bg-gray-100 max-w-md mx-auto shadow-xl">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex-1 overflow-hidden">
                  {renderContent()}
                </div>
                {renderBottomTabs()}
              </>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
