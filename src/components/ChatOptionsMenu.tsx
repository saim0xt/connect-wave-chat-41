
import React, { useState } from 'react';
import { MoreVertical, Phone, Video, Search, VolumeX, Trash2, AlertTriangle, Ban, Settings, Info, Star, Archive, MessageSquare, BarChart3, Shield, File, Calendar, Users } from 'lucide-react';
import { Chat } from '../types/Message';
import AIFeaturesHub from './ai/AIFeaturesHub';
import GroupThreadsScreen from './ai/GroupThreadsScreen';
import GroupPollAnalyticsScreen from './ai/GroupPollAnalyticsScreen';
import TempAdminRolesScreen from './ai/TempAdminRolesScreen';
import GroupFilesTabScreen from './ai/GroupFilesTabScreen';
import GroupEventSchedulingScreen from './ai/GroupEventSchedulingScreen';

interface ChatOptionsMenuProps {
  chat: Chat;
  onContactInfo: () => void;
  onChatSettings: () => void;
  onSearchMessages: () => void;
  onMuteChat: () => void;
  onClearChat: () => void;
  onReportChat: () => void;
  onBlockContact: () => void;
  onCall: () => void;
  onVideoCall: () => void;
}

const ChatOptionsMenu: React.FC<ChatOptionsMenuProps> = ({
  chat,
  onContactInfo,
  onChatSettings,
  onSearchMessages,
  onMuteChat,
  onClearChat,
  onReportChat,
  onBlockContact,
  onCall,
  onVideoCall,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAIFeatures, setShowAIFeatures] = useState(false);
  const [showGroupThreads, setShowGroupThreads] = useState(false);
  const [showPollAnalytics, setShowPollAnalytics] = useState(false);
  const [showTempAdminRoles, setShowTempAdminRoles] = useState(false);
  const [showGroupFiles, setShowGroupFiles] = useState(false);
  const [showGroupEvents, setShowGroupEvents] = useState(false);

  const handleOptionClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
        >
          <MoreVertical className="w-5 h-5" />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border z-20 py-2">
              {/* Main Actions */}
              <button
                onClick={() => handleOptionClick(onContactInfo)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <Info className="w-4 h-4 text-blue-500" />
                <span className="text-gray-700">{chat.isGroup ? 'Group Info' : 'Contact Info'}</span>
              </button>

              <button
                onClick={() => handleOptionClick(onSearchMessages)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <Search className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">Search Messages</span>
              </button>

              {/* Group-specific features */}
              {chat.isGroup && (
                <>
                  <div className="border-t my-2"></div>
                  <div className="px-4 py-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Group Features</span>
                  </div>

                  <button
                    onClick={() => handleOptionClick(() => setShowGroupThreads(true))}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <MessageSquare className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-700">Subgroups/Threads</span>
                  </button>

                  <button
                    onClick={() => handleOptionClick(() => setShowPollAnalytics(true))}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <BarChart3 className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-700">Poll Analytics</span>
                  </button>

                  <button
                    onClick={() => handleOptionClick(() => setShowTempAdminRoles(true))}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <Shield className="w-4 h-4 text-orange-500" />
                    <span className="text-gray-700">Temporary Admin Roles</span>
                  </button>

                  <button
                    onClick={() => handleOptionClick(() => setShowGroupFiles(true))}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <File className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700">Group Files</span>
                  </button>

                  <button
                    onClick={() => handleOptionClick(() => setShowGroupEvents(true))}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <Calendar className="w-4 h-4 text-red-500" />
                    <span className="text-gray-700">Event Scheduling</span>
                  </button>
                </>
              )}

              <div className="border-t my-2"></div>

              {/* AI Features */}
              <button
                onClick={() => handleOptionClick(() => setShowAIFeatures(true))}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-gray-700">AI Features</span>
              </button>

              <button
                onClick={() => handleOptionClick(onChatSettings)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <Settings className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">Chat Settings</span>
              </button>

              <button
                onClick={() => handleOptionClick(onMuteChat)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <VolumeX className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{chat.muted ? 'Unmute' : 'Mute'} Chat</span>
              </button>

              <div className="border-t my-2"></div>

              {/* Destructive Actions */}
              <button
                onClick={() => handleOptionClick(onClearChat)}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-left"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
                <span className="text-red-600">Clear Chat</span>
              </button>

              {!chat.isGroup && (
                <>
                  <button
                    onClick={() => handleOptionClick(onReportChat)}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-left"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-red-600">Report Contact</span>
                  </button>

                  <button
                    onClick={() => handleOptionClick(onBlockContact)}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-left"
                  >
                    <Ban className="w-4 h-4 text-red-500" />
                    <span className="text-red-600">Block Contact</span>
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* AI Features Hub */}
      <AIFeaturesHub
        isOpen={showAIFeatures}
        onClose={() => setShowAIFeatures(false)}
        chatName={chat.name}
      />

      {/* Group Features */}
      <GroupThreadsScreen
        isOpen={showGroupThreads}
        onClose={() => setShowGroupThreads(false)}
        groupName={chat.name}
      />

      <GroupPollAnalyticsScreen
        isOpen={showPollAnalytics}
        onClose={() => setShowPollAnalytics(false)}
        groupName={chat.name}
      />

      <TempAdminRolesScreen
        isOpen={showTempAdminRoles}
        onClose={() => setShowTempAdminRoles(false)}
        groupName={chat.name}
      />

      <GroupFilesTabScreen
        isOpen={showGroupFiles}
        onClose={() => setShowGroupFiles(false)}
        groupName={chat.name}
      />

      <GroupEventSchedulingScreen
        isOpen={showGroupEvents}
        onClose={() => setShowGroupEvents(false)}
        groupName={chat.name}
      />
    </>
  );
};

export default ChatOptionsMenu;
