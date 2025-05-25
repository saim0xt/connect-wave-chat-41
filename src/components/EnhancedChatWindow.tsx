import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Smile, Paperclip, Mic, Send, Check, CheckCheck, Image, Camera, File } from 'lucide-react';
import { Chat, Message } from '../types/Message';
import ChatOptionsMenu from './ChatOptionsMenu';
import ContactInfoDialog from './ContactInfoDialog';
import MediaGalleryDialog from './MediaGalleryDialog';
import { getSurname } from '../utils/nameUtils';

interface EnhancedChatWindowProps {
  chat: Chat;
  onBack: () => void;
  onCall?: (contact: { name: string; avatar?: string }) => void;
  onVideoCall?: (contact: { name: string; avatar?: string }) => void;
}

const EnhancedChatWindow: React.FC<EnhancedChatWindowProps> = ({ 
  chat, 
  onBack,
  onCall,
  onVideoCall
}) => {
  const [inputText, setInputText] = useState('');
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [showMediaGallery, setShowMediaGallery] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hello there!',
      time: new Date(Date.now() - 15 * 60 * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'other',
      senderName: chat.name,
      status: 'read'
    },
    {
      id: 2,
      text: 'Hey! How are you doing today?',
      time: new Date(Date.now() - 10 * 60 * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'other',
      senderName: chat.name,
      status: 'read'
    },
    {
      id: 3,
      text: 'I\'m doing great! Just finished a project. How about you?',
      time: new Date(Date.now() - 8 * 60 * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'me',
      senderName: 'You',
      status: 'read'
    },
    {
      id: 4,
      text: 'That\'s awesome! I\'d love to hear more about it.',
      time: new Date(Date.now() - 5 * 60 * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'other',
      senderName: chat.name,
      status: 'read'
    },
    {
      id: 5,
      text: 'Sure! Let\'s catch up soon. Maybe we can have a video call?',
      time: new Date(Date.now() - 2 * 60 * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'me',
      senderName: 'You',
      status: 'delivered'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now(),
        text: inputText,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        sender: 'me',
        senderName: 'You',
        status: 'sent'
      };
      
      setMessages(prev => [...prev, newMessage]);
      setInputText('');
      
      // Simulate delivery
      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
          )
        );
      }, 1000);
    }
  };

  const handleCall = () => {
    console.log('Voice call initiated with:', chat.name);
    onCall?.({ name: chat.name });
  };

  const handleVideoCall = () => {
    console.log('Video call initiated with:', chat.name);
    onVideoCall?.({ name: chat.name });
  };

  const handleContactInfo = () => {
    console.log('Opening contact info for:', chat.name);
    setShowContactInfo(true);
  };

  const handleChatSettings = () => {
    console.log('Opening chat settings');
  };

  const handleSearchMessages = () => {
    console.log('Searching messages');
  };

  const handleMuteChat = () => {
    console.log('Toggling mute for chat');
  };

  const handleClearChat = () => {
    console.log('Clearing chat');
    setMessages([]);
  };

  const handleReportChat = () => {
    console.log('Reporting chat');
  };

  const handleBlockContact = () => {
    console.log('Blocking contact:', chat.name);
  };

  const handleAttachPhoto = () => {
    console.log('Attaching photo');
    setShowAttachMenu(false);
    // TODO: Open camera or photo picker
  };

  const handleAttachFile = () => {
    console.log('Attaching file');
    setShowAttachMenu(false);
    // TODO: Open file picker
  };

  const handleViewMedia = () => {
    console.log('Opening media gallery');
    setShowMediaGallery(true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const surname = getSurname(chat.name);

  return (
    <>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            
            <div 
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer"
              onClick={handleContactInfo}
            >
              <span className="font-bold text-sm">
                {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
            
            <div className="min-w-0 flex-1 cursor-pointer" onClick={handleContactInfo}>
              <h3 className="font-semibold text-lg truncate">{surname}</h3>
              <p className="text-sm opacity-90">
                {chat.online ? 'Online' : 'Last seen 2h ago'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button 
              onClick={handleViewMedia}
              className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
              title="View media"
            >
              <Image className="w-5 h-5" />
            </button>
            <button 
              onClick={handleVideoCall}
              className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
            >
              <Video className="w-5 h-5" />
            </button>
            <button 
              onClick={handleCall}
              className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
            >
              <Phone className="w-5 h-5" />
            </button>
            
            <ChatOptionsMenu
              chat={chat}
              onContactInfo={handleContactInfo}
              onChatSettings={handleChatSettings}
              onSearchMessages={handleSearchMessages}
              onMuteChat={handleMuteChat}
              onClearChat={handleClearChat}
              onReportChat={handleReportChat}
              onBlockContact={handleBlockContact}
              onCall={handleCall}
              onVideoCall={handleVideoCall}
            />
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
          {messages.map((message, index) => {
            const isOwnMessage = message.sender === 'me';
            const showAvatar = !isOwnMessage && (index === 0 || messages[index - 1].sender !== message.sender);
            
            return (
              <div
                key={message.id}
                className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} items-end space-x-2`}
              >
                {!isOwnMessage && (
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 ${showAvatar ? 'visible' : 'invisible'}`}>
                    {showAvatar && (
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}
                
                <div className={`max-w-xs lg:max-w-md ${isOwnMessage ? 'order-1' : 'order-2'}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm ${
                      isOwnMessage
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  </div>
                  
                  <div className={`flex items-center mt-1 space-x-1 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-xs text-gray-500">
                      {message.time}
                    </span>
                    {isOwnMessage && (
                      <div className="flex items-center">
                        {message.status === 'read' ? (
                          <CheckCheck className="w-4 h-4 text-blue-500" />
                        ) : message.status === 'delivered' ? (
                          <CheckCheck className="w-4 h-4 text-gray-400" />
                        ) : (
                          <Check className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button 
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation active:scale-95"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              
              {showAttachMenu && (
                <div className="absolute bottom-full left-0 mb-2 bg-white rounded-xl shadow-xl p-3 flex space-x-2 border z-10">
                  <button 
                    onClick={handleAttachPhoto}
                    className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors touch-manipulation"
                    title="Camera/Photo"
                  >
                    <Camera className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={handleAttachFile}
                    className="p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors touch-manipulation"
                    title="File"
                  >
                    <File className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="w-full px-4 py-3 bg-gray-100 rounded-full border-none outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-500 hover:text-gray-700 rounded-full transition-colors touch-manipulation active:scale-95">
                <Smile className="w-5 h-5" />
              </button>
            </div>
            
            {inputText.trim() ? (
              <button 
                onClick={handleSendMessage}
                className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 shadow-lg touch-manipulation active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            ) : (
              <button className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation active:scale-95">
                <Mic className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <ContactInfoDialog
        isOpen={showContactInfo}
        onClose={() => setShowContactInfo(false)}
        chat={chat}
        onCall={handleCall}
        onVideoCall={handleVideoCall}
        onMessage={() => setShowContactInfo(false)}
        onMute={handleMuteChat}
        onBlock={handleBlockContact}
        onDelete={() => console.log('Delete contact')}
      />

      <MediaGalleryDialog
        isOpen={showMediaGallery}
        onClose={() => setShowMediaGallery(false)}
      />
    </>
  );
};

export default EnhancedChatWindow;
