import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Smile, Paperclip, Mic, Send, Check, CheckCheck, Image, Camera, File, MapPin, MessageSquare } from 'lucide-react';
import { Chat, Message } from '../types/Message';
import ChatOptionsMenu from './ChatOptionsMenu';
import ContactInfoDialog from './ContactInfoDialog';
import MediaGalleryDialog from './MediaGalleryDialog';
import MessageContextMenu from './MessageContextMenu';
import LocationShare from './LocationShare';
import VoiceRecorder from './VoiceRecorder';
import VoiceMessage from './VoiceMessage';
import MessageReactions from './MessageReactions';
import TypingIndicator from './TypingIndicator';
import ThreadView from './ThreadView';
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
  const [showLocationShare, setShowLocationShare] = useState(false);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [showThreadView, setShowThreadView] = useState(false);
  const [selectedThreadMessage, setSelectedThreadMessage] = useState<Message | null>(null);
  const [editingMessage, setEditingMessage] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [isTyping, setIsTyping] = useState(false);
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

  // Simulate typing indicator
  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;
    
    if (inputText) {
      setIsTyping(true);
      typingTimeout = setTimeout(() => {
        setIsTyping(false);
      }, 1000);
    } else {
      setIsTyping(false);
    }

    return () => {
      if (typingTimeout) clearTimeout(typingTimeout);
    };
  }, [inputText]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now(),
        text: inputText,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        sender: 'me',
        senderName: 'You',
        status: 'sent',
        replyTo: replyingTo?.id
      };
      
      setMessages(prev => [...prev, newMessage]);
      setInputText('');
      setReplyingTo(null);
      
      // Simulate delivery and read receipts
      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
          )
        );
      }, 1000);

      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
          )
        );
      }, 2000);
    }
  };

  const handleSendVoiceMessage = (audioBlob: Blob, duration: number) => {
    const audioUrl = URL.createObjectURL(audioBlob);
    const newMessage: Message = {
      id: Date.now(),
      text: 'Voice message',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'me',
      senderName: 'You',
      status: 'sent',
      messageType: 'voice',
      voiceData: {
        duration,
        waveform: Array.from({ length: 20 }, () => Math.random()),
        isPlaying: false
      },
      mediaUrl: audioUrl
    };
    
    setMessages(prev => [...prev, newMessage]);
    setShowVoiceRecorder(false);
    setShowAttachMenu(false);
    
    // Simulate delivery
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
        )
      );
    }, 1000);
  };

  const handleReactToMessage = (messageId: number, reaction: any) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const reactions = { ...msg.reactions };
        reactions[reaction] = (reactions[reaction] || 0) + 1;
        return { ...msg, reactions };
      }
      return msg;
    }));
  };

  const handleOpenThread = (message: Message) => {
    setSelectedThreadMessage(message);
    setShowThreadView(true);
  };

  const handleSendThreadReply = (text: string) => {
    if (selectedThreadMessage) {
      const newReply: Message = {
        id: Date.now(),
        text,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        sender: 'me',
        senderName: 'You',
        status: 'sent',
        threadId: selectedThreadMessage.id.toString(),
        replyTo: selectedThreadMessage.id
      };
      
      setMessages(prev => [...prev, newReply]);
    }
  };

  const getThreadMessages = (parentId: number) => {
    return messages.filter(msg => msg.threadId === parentId.toString());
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

  const handleReplyToMessage = (message: Message) => {
    setReplyingTo(message);
  };

  const handleForwardMessage = (messageId: number) => {
    console.log('Forward message:', messageId);
  };

  const handleEditMessage = (messageId: number, currentText: string) => {
    setEditingMessage(messageId);
    setEditText(currentText);
  };

  const saveEdit = () => {
    if (editingMessage && editText.trim()) {
      setMessages(prev => prev.map(msg => 
        msg.id === editingMessage 
          ? { 
              ...msg, 
              text: editText, 
              edited: true, 
              editedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
            } 
          : msg
      ));
    }
    setEditingMessage(null);
    setEditText('');
  };

  const handleDeleteMessage = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { 
            ...msg, 
            deleted: true, 
            text: 'This message was deleted',
            deletedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
          } 
        : msg
    ));
  };

  const handleDeleteForEveryone = (messageId: number) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
  };

  const handleStarMessage = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, starred: !msg.starred } : msg
    ));
  };

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleBumpMessage = (messageId: number) => {
    const messageToMove = messages.find(msg => msg.id === messageId);
    if (messageToMove) {
      const updatedMessage = {
        ...messageToMove,
        id: Date.now(),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        text: `🔄 ${messageToMove.text}`
      };
      setMessages(prev => [...prev, updatedMessage]);
    }
  };

  const handleLocationShare = (duration: number, location: any) => {
    const locationMessage: Message = {
      id: Date.now(),
      text: `📍 Sharing live location for ${duration} minutes`,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sender: 'me',
      senderName: 'You',
      status: 'sent',
      messageType: 'location',
      location: {
        latitude: location.lat,
        longitude: location.lng,
        address: location.address,
        isLive: true
      }
    };
    
    setMessages(prev => [...prev, locationMessage]);
    setShowLocationShare(false);
    setShowAttachMenu(false);
  };

  const handleAttachPhoto = () => {
    console.log('Attaching photo');
    setShowAttachMenu(false);
  };

  const handleAttachFile = () => {
    console.log('Attaching file');
    setShowAttachMenu(false);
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

  if (showThreadView && selectedThreadMessage) {
    return (
      <ThreadView
        parentMessage={selectedThreadMessage}
        threadMessages={getThreadMessages(selectedThreadMessage.id)}
        onBack={() => setShowThreadView(false)}
        onSendReply={handleSendThreadReply}
        onReact={handleReactToMessage}
      />
    );
  }

  return (
    <>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-4 flex items-center justify-between shadow-lg">
          {/* ... keep existing code (header content) */}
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

        {/* Reply Banner */}
        {replyingTo && (
          <div className="p-4 bg-blue-50 border-b border-blue-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-1 h-8 bg-blue-500 rounded"></div>
              <div>
                <p className="text-sm font-medium text-blue-700">
                  Replying to {replyingTo.senderName || (replyingTo.sender === 'me' ? 'You' : 'Contact')}
                </p>
                <p className="text-sm text-blue-600 truncate max-w-xs">
                  {replyingTo.deleted ? 'This message was deleted' : replyingTo.text}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setReplyingTo(null)}
              className="p-2 text-blue-500 hover:bg-blue-100 rounded-full transition-colors"
            >
              ×
            </button>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
          {messages.map((message, index) => {
            const isOwnMessage = message.sender === 'me';
            const showAvatar = !isOwnMessage && (index === 0 || messages[index - 1].sender !== message.sender);
            const threadCount = getThreadMessages(message.id).length;
            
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
                  {/* Reply Reference */}
                  {message.replyTo && (
                    <div className="mb-2 ml-4">
                      <div className="bg-gray-100 border-l-4 border-purple-500 p-2 rounded text-xs">
                        <p className="font-medium text-gray-600">
                          {messages.find(m => m.id === message.replyTo)?.senderName || 'Contact'}
                        </p>
                        <p className="text-gray-500 truncate">
                          {messages.find(m => m.id === message.replyTo)?.text || 'Message not found'}
                        </p>
                      </div>
                    </div>
                  )}

                  {editingMessage === message.id ? (
                    <div className="bg-gray-100 p-4 rounded-2xl">
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                        onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                        autoFocus
                      />
                      <div className="flex space-x-2 mt-3">
                        <button 
                          onClick={saveEdit}
                          className="px-4 py-2 bg-purple-500 text-white rounded-xl text-sm font-medium hover:bg-purple-600 transition-colors"
                        >
                          Save
                        </button>
                        <button 
                          onClick={() => setEditingMessage(null)}
                          className="px-4 py-2 bg-gray-500 text-white rounded-xl text-sm font-medium hover:bg-gray-600 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <MessageContextMenu
                      message={message}
                      onReply={handleReplyToMessage}
                      onForward={handleForwardMessage}
                      onEdit={handleEditMessage}
                      onDelete={handleDeleteMessage}
                      onDeleteForEveryone={handleDeleteForEveryone}
                      onStar={handleStarMessage}
                      onCopy={handleCopyMessage}
                      onReact={handleReactToMessage}
                      onBump={handleBumpMessage}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl cursor-pointer transition-all duration-200 ${
                          isOwnMessage
                            ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-br-sm'
                            : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                        } ${message.deleted ? 'opacity-60 italic' : ''} shadow-sm hover:shadow-md`}
                      >
                        {/* Voice Message Display */}
                        {message.messageType === 'voice' && message.voiceData ? (
                          <VoiceMessage 
                            duration={message.voiceData.duration}
                            audioUrl={message.mediaUrl}
                            waveform={message.voiceData.waveform}
                            isOwnMessage={isOwnMessage}
                          />
                        ) : (
                          <>
                            {/* Location message display */}
                            {message.messageType === 'location' && message.location && (
                              <div className="mb-2">
                                <div className="bg-white/20 rounded-lg p-2 flex items-center space-x-2">
                                  <MapPin className="w-4 h-4" />
                                  <div>
                                    <p className="text-xs font-medium">Live Location</p>
                                    <p className="text-xs opacity-75">{message.location.address}</p>
                                  </div>
                                </div>
                              </div>
                            )}

                            <p className="text-sm leading-relaxed">{message.text}</p>
                          </>
                        )}
                        
                        <div className={`flex items-center justify-between mt-2 ${
                          isOwnMessage ? 'text-white/80' : 'text-gray-500'
                        }`}>
                          <div className="flex items-center space-x-1">
                            <span className="text-xs font-medium">{message.time}</span>
                            {message.edited && (
                              <span className="text-xs opacity-75">(edited)</span>
                            )}
                          </div>
                          <div className="flex items-center space-x-1">
                            {isOwnMessage && (
                              <>
                                {message.status === 'read' ? (
                                  <CheckCheck className="w-4 h-4 text-blue-300" />
                                ) : message.status === 'delivered' ? (
                                  <CheckCheck className="w-4 h-4 text-white/60" />
                                ) : (
                                  <Check className="w-4 h-4 text-white/60" />
                                )}
                              </>
                            )}
                          </div>
                        </div>

                        {/* Message Reactions */}
                        <MessageReactions 
                          reactions={message.reactions}
                          onReact={(reaction) => handleReactToMessage(message.id, reaction)}
                          isOwnMessage={isOwnMessage}
                        />

                        {/* Thread Button */}
                        {threadCount > 0 && (
                          <button
                            onClick={() => handleOpenThread(message)}
                            className={`mt-2 flex items-center space-x-1 text-xs px-2 py-1 rounded-full transition-colors ${
                              isOwnMessage 
                                ? 'bg-white/20 text-white hover:bg-white/30' 
                                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                            }`}
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>{threadCount} {threadCount === 1 ? 'reply' : 'replies'}</span>
                          </button>
                        )}
                      </div>
                    </MessageContextMenu>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* Typing Indicator */}
          {chat.isTyping && (
            <TypingIndicator 
              userName={chat.name}
              isGroup={chat.isGroup}
              typingUsers={chat.typingUsers}
            />
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Voice Recorder */}
        {showVoiceRecorder && (
          <div className="p-4 bg-gray-50 border-t">
            <VoiceRecorder
              onSend={handleSendVoiceMessage}
              onCancel={() => setShowVoiceRecorder(false)}
            />
          </div>
        )}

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
                  <button 
                    onClick={() => setShowLocationShare(true)}
                    className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors touch-manipulation"
                    title="Share Location"
                  >
                    <MapPin className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setShowVoiceRecorder(true)}
                    className="p-3 bg-purple-100 text-purple-600 rounded-xl hover:bg-purple-200 transition-colors touch-manipulation"
                    title="Voice Message"
                  >
                    <Mic className="w-5 h-5" />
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
              <button 
                onClick={() => setShowVoiceRecorder(true)}
                className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation active:scale-95"
              >
                <Mic className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ... keep existing code (dialogs) */}
      <ContactInfoDialog
        isOpen={showContactInfo}
        onClose={() => setShowContactInfo(false)}
        chat={chat}
        onCall={() => onCall?.({ name: chat.name })}
        onVideoCall={() => onVideoCall?.({ name: chat.name })}
        onMessage={() => setShowContactInfo(false)}
        onMute={() => console.log('Mute chat')}
        onBlock={() => console.log('Block contact')}
        onDelete={() => console.log('Delete contact')}
      />

      <MediaGalleryDialog
        isOpen={showMediaGallery}
        onClose={() => setShowMediaGallery(false)}
      />

      <LocationShare
        isOpen={showLocationShare}
        onClose={() => setShowLocationShare(false)}
        onShare={handleLocationShare}
      />
    </>
  );
};

export default EnhancedChatWindow;
