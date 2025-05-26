
import React, { useState, useEffect } from 'react';
import ChatList from '../components/ChatList';
import EnhancedChatWindow from '../components/EnhancedChatWindow';
import ContactList from '../components/ContactList';
import ProfilePanel from '../components/ProfilePanel';
import SettingsPanel from '../components/SettingsPanel';
import EnhancedStatusPanel from '../components/EnhancedStatusPanel';
import EnhancedCallsPanel from '../components/EnhancedCallsPanel';
import CallingInterface from '../components/CallingInterface';
import AuthContainer from '../components/auth/AuthContainer';
import NetworkingHub from '../components/networking/NetworkingHub';
import { MessageSquare, Users, Settings, Phone, Camera, Zap, Wifi } from 'lucide-react';
import { Chat } from '../types/Message';
import { useCallContext } from '../App';

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState('chats');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [currentCall, setCurrentCall] = useState<{
    contact: {
      name: string;
      avatar?: string;
    };
    isVideo: boolean;
    isIncoming: boolean;
  } | null>(null);
  const {
    isInCall,
    setIsInCall
  } = useCallContext();

  // Check for existing auth on mount
  useEffect(() => {
    const checkAuth = () => {
      const isLoggedIn = localStorage.getItem('connectwave_auth');
      setIsAuthenticated(!!isLoggedIn);
    };
    checkAuth();
  }, []);

  const handleAuthComplete = () => {
    localStorage.setItem('connectwave_auth', 'true');
    setIsAuthenticated(true);
  };

  // If not authenticated, show auth screens
  if (!isAuthenticated) {
    return <AuthContainer onAuthComplete={handleAuthComplete} />;
  }

  // Listen for call events from contacts
  useEffect(() => {
    const handleStartCall = (event: CustomEvent) => {
      const {
        contact,
        isVideo,
        isIncoming
      } = event.detail;
      setCurrentCall({
        contact,
        isVideo,
        isIncoming
      });
      setIsInCall(true);
    };
    window.addEventListener('startCall', handleStartCall as EventListener);
    return () => {
      window.removeEventListener('startCall', handleStartCall as EventListener);
    };
  }, [setIsInCall]);

  const handleStartCall = (contact: {
    name: string;
    avatar?: string;
  }, isVideo: boolean, isIncoming: boolean = false) => {
    console.log('Starting call with:', contact.name, 'Video:', isVideo, 'Incoming:', isIncoming);
    setCurrentCall({
      contact,
      isVideo,
      isIncoming
    });
    setIsInCall(true);
  };

  const handleEndCall = () => {
    console.log('Ending call');
    setCurrentCall(null);
    setIsInCall(false);
  };

  const handleAcceptCall = () => {
    console.log('Call accepted');
  };

  const handleDeclineCall = () => {
    console.log('Call declined');
    handleEndCall();
  };

  // If in call, show calling interface
  if (isInCall && currentCall) {
    return (
      <div className="h-screen">
        <CallingInterface 
          contact={currentCall.contact} 
          isVideo={currentCall.isVideo} 
          isIncoming={currentCall.isIncoming} 
          onEndCall={handleEndCall} 
          onAcceptCall={handleAcceptCall} 
          onDeclineCall={handleDeclineCall} 
        />
      </div>
    );
  }

  const renderMainContent = () => {
    switch (activeView) {
      case 'chats':
        return selectedChat ? (
          <EnhancedChatWindow 
            chat={selectedChat} 
            onBack={() => setSelectedChat(null)} 
            onCall={contact => handleStartCall(contact, false)} 
            onVideoCall={contact => handleStartCall(contact, true)} 
          />
        ) : (
          <ChatList onSelectChat={setSelectedChat} />
        );
      case 'status':
        return <EnhancedStatusPanel />;
      case 'calls':
        return <EnhancedCallsPanel onStartCall={handleStartCall} />;
      case 'contacts':
        return <ContactList onSelectChat={setSelectedChat} />;
      case 'networking':
        return <NetworkingHub />;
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
      calls: 3,
      networking: 5
    };
    return counts[viewId as keyof typeof counts] || 0;
  };

  const handleViewChange = (viewId: string) => {
    setActiveView(viewId);
    setSelectedChat(null);
  };

  // Hide header when in chat view
  const showHeader = !selectedChat;

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex flex-col overflow-hidden">
      {/* Header - Hidden when in chat view */}
      {showHeader && (
        <div className="bg-white shadow-xl border-b px-4 py-3 flex items-center justify-between flex-shrink-0 animate-fade-in">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">ConnectWave</h1>
              <p className="text-xs font-medium text-zinc-950">Anywhere anytime</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Online</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderMainContent()}
      </div>

      {/* Bottom Navigation - Hidden during calls */}
      {!isInCall && (
        <div className="bg-white border-t px-2 py-2 flex-shrink-0">
          <div className="flex justify-around items-center max-w-lg mx-auto">
            {[
              {
                id: 'chats',
                icon: MessageSquare,
                label: 'Chats',
                badge: getUnreadCount('chats')
              },
              {
                id: 'status',
                icon: Camera,
                label: 'Status',
                badge: getUnreadCount('status')
              },
              {
                id: 'calls',
                icon: Phone,
                label: 'Calls',
                badge: getUnreadCount('calls')
              },
              {
                id: 'contacts',
                icon: Users,
                label: 'Contacts'
              },
              {
                id: 'networking',
                icon: Wifi,
                label: 'Network',
                badge: getUnreadCount('networking')
              },
              {
                id: 'settings',
                icon: Settings,
                label: 'Settings'
              }
            ].map(({ id, icon: Icon, label, badge }) => (
              <button
                key={id}
                onClick={() => handleViewChange(id)}
                className={`relative flex flex-col items-center space-y-1 p-3 rounded-2xl transition-all duration-300 min-w-0 ${
                  activeView === id
                    ? 'text-white bg-gradient-to-t from-purple-500 to-blue-500 scale-105 shadow-lg'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gradient-to-t hover:from-gray-50 hover:to-purple-50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-xs font-semibold truncate">{label}</span>
                {badge && badge > 0 && (
                  <div className="absolute -top-1 -right-1 min-w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center px-1 shadow-lg">
                    <span className="text-xs text-white font-bold">
                      {badge > 99 ? '99+' : badge}
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
