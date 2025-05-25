import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, Send, Plus, Mic, MicOff, Heart, ThumbsUp, Laugh, Angry, MoreVertical, Reply, Forward, Star, Edit3, Trash2, Copy, Search, Paperclip, Camera, MapPin, Smile, X, Check, CheckCheck, Play, Pause, Download, File, User, Clock, Shield, Eye, EyeOff } from 'lucide-react';
import { Message, MessageReactions, Chat, User as UserType } from '../types/Message';
import ChatOptionsMenu from './ChatOptionsMenu';
import CallingInterface from './CallingInterface';

interface EnhancedChatWindowProps {
  chat: Chat;
  onBack: () => void;
  onCallStart?: () => void;
  onCallEnd?: () => void;
}

const EnhancedChatWindow: React.FC<EnhancedChatWindowProps> = ({ chat, onBack, onCallStart, onCallEnd }) => {
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [disappearingTimer, setDisappearingTimer] = useState<number | null>(null);
  const [showCalling, setShowCalling] = useState(false);
  const [callingType, setCallingType] = useState<'voice' | 'video'>('voice');
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hey! How are you doing? 👋',
      sender: 'other',
      senderName: chat.isGroup ? 'Alice' : chat.name,
      time: '10:30',
      status: 'read',
      reactions: { heart: 1 },
      messageType: 'text'
    },
    {
      id: 2,
      text: "I'm doing great! Just finished a big project at work.",
      sender: 'me',
      time: '10:32',
      status: 'read',
      messageType: 'text'
    },
    {
      id: 3,
      text: "",
      sender: 'other',
      senderName: chat.isGroup ? 'Bob' : chat.name,
      time: '10:33',
      status: 'read',
      messageType: 'voice',
      mediaUrl: '/audio-sample.mp3',
      duration: '0:45'
    },
    {
      id: 4,
      text: "Check out this photo from my vacation! 📸",
      sender: 'me',
      time: '10:35',
      status: 'delivered',
      starred: true,
      messageType: 'image',
      mediaUrl: '/placeholder.svg'
    },
    {
      id: 5,
      text: "",
      sender: 'other',
      senderName: chat.isGroup ? 'Charlie' : chat.name,
      time: '10:36',
      status: 'read',
      messageType: 'location',
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: 'New York, NY',
        isLive: false
      }
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [editingMessage, setEditingMessage] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [playingAudio, setPlayingAudio] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recordingInterval = useRef<NodeJS.Timeout>();

  // Call handlers with prop callbacks
  const handleVoiceCall = () => {
    console.log('Starting voice call with', chat.name);
    setCallingType('voice');
    setShowCalling(true);
    setIsIncomingCall(false);
    onCallStart?.();
  };

  const handleVideoCall = () => {
    console.log('Starting video call with', chat.name);
    setCallingType('video');
    setShowCalling(true);
    setIsIncomingCall(false);
    onCallStart?.();
  };

  const handleEndCall = () => {
    console.log('Call ended');
    setShowCalling(false);
    setIsIncomingCall(false);
    onCallEnd?.();
  };

  const handleAcceptCall = () => {
    console.log('Call accepted');
    setIsIncomingCall(false);
  };

  const handleDeclineCall = () => {
    console.log('Call declined');
    setShowCalling(false);
    setIsIncomingCall(false);
    onCallEnd?.();
  };

  // Options menu handlers
  const handleContactInfo = () => {
    console.log('Show contact info for', chat.name);
  };

  const handleChatSettings = () => {
    console.log('Show chat settings for', chat.name);
  };

  const handleSearchMessages = () => {
    setShowSearch(true);
    console.log('Search messages in chat with', chat.name);
  };

  const handleMuteChat = () => {
    console.log('Toggle mute for chat with', chat.name);
  };

  const handleClearChat = () => {
    console.log('Clear chat with', chat.name);
    setMessages([]);
  };

  const handleReportChat = () => {
    console.log('Report chat with', chat.name);
  };

  const handleBlockContact = () => {
    console.log('Block contact', chat.name);
  };

  // Add click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      setSelectedMessage(null);
      setShowAttachMenu(false);
      setShowEmojiPicker(false);
    };

    if (selectedMessage || showAttachMenu || showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectedMessage, showAttachMenu, showEmojiPicker]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isRecording) {
      recordingInterval.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
      setRecordingDuration(0);
    }

    return () => {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
    };
  }, [isRecording]);

  const sendMessage = (type: 'text' | 'voice' | 'image' | 'video' | 'document' | 'location' = 'text', content?: any) => {
    if (type === 'text' && !message.trim()) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      text: type === 'text' ? message : content?.caption || '',
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      replyTo: replyingTo?.id,
      messageType: type,
      mediaUrl: content?.url,
      fileName: content?.fileName,
      fileSize: content?.fileSize,
      duration: content?.duration,
      location: content?.location,
      contact: content?.contact,
      disappearAfter: disappearingTimer || undefined
    };

    setMessages([...messages, newMessage]);
    setMessage('');
    setReplyingTo(null);
    setShowAttachMenu(false);
    setDisappearingTimer(null);
    
    // Simulate delivery and read status
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
      ));
    }, 1000);

    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
      ));
    }, 2000);
  };

  const startVoiceRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
  };

  const stopVoiceRecording = () => {
    setIsRecording(false);
    if (recordingDuration > 0) {
      sendMessage('voice', {
        duration: `${Math.floor(recordingDuration / 60)}:${(recordingDuration % 60).toString().padStart(2, '0')}`,
        url: '/voice-recording.mp3'
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileType = file.type.startsWith('image/') ? 'image' : 
                      file.type.startsWith('video/') ? 'video' : 'document';
      
      sendMessage(fileType, {
        url: URL.createObjectURL(file),
        fileName: file.name,
        fileSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`
      });
    }
  };

  const shareLocation = () => {
    sendMessage('location', {
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: 'Current Location',
        isLive: false
      }
    });
  };

  const addReaction = (messageId: number, reaction: keyof MessageReactions) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const reactions = { ...msg.reactions };
        reactions[reaction] = (reactions[reaction] || 0) + 1;
        return { ...msg, reactions };
      }
      return msg;
    }));
    setSelectedMessage(null);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Get surname from full name
  const getSurname = (fullName: string) => {
    const names = fullName.split(' ');
    return names.length > 1 ? names[names.length - 1] : fullName;
  };

  // Show calling interface if active
  if (showCalling) {
    return (
      <CallingInterface
        contact={{ name: chat.name, avatar: chat.avatar }}
        isVideo={callingType === 'video'}
        isIncoming={isIncomingCall}
        onEndCall={handleEndCall}
        onAcceptCall={handleAcceptCall}
        onDeclineCall={handleDeclineCall}
      />
    );
  }

  const renderMessage = (msg: Message) => {
    const isMe = msg.sender === 'me';
    
    return (
      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-4`}>
        <div className="max-w-xs lg:max-w-md relative group">
          {msg.replyTo && (
            <div className="mb-2 ml-4">
              <div className="bg-gray-100 border-l-4 border-purple-500 p-2 rounded text-xs">
                <p className="font-medium text-gray-600">
                  {messages.find(m => m.id === msg.replyTo)?.senderName || 'Contact'}
                </p>
                <p className="text-gray-500 truncate">
                  {messages.find(m => m.id === msg.replyTo)?.text || 'Message'}
                </p>
              </div>
            </div>
          )}

          <div
            className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 ${
              isMe
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl'
                : 'bg-white shadow-md border hover:shadow-lg'
            } ${msg.deleted ? 'opacity-60 italic' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedMessage(selectedMessage === msg.id ? null : msg.id);
            }}
          >
            {chat.isGroup && !isMe && (
              <p className="text-xs font-bold mb-1 text-purple-200">
                {msg.senderName}
              </p>
            )}

            {msg.messageType === 'text' && (
              <p className="text-sm leading-relaxed">{msg.text}</p>
            )}

            {msg.messageType === 'image' && (
              <div>
                <img 
                  src={msg.mediaUrl} 
                  alt="Shared image" 
                  className="rounded-lg max-w-full h-auto mb-2"
                />
                {msg.text && <p className="text-sm">{msg.text}</p>}
              </div>
            )}

            {msg.messageType === 'voice' && (
              <div className="flex items-center space-x-3 min-w-48">
                <button 
                  onClick={() => setPlayingAudio(playingAudio === msg.id ? null : msg.id)}
                  className={`p-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-purple-100'}`}
                >
                  {playingAudio === msg.id ? 
                    <Pause className="w-4 h-4" /> : 
                    <Play className="w-4 h-4" />
                  }
                </button>
                <div className="flex-1">
                  <div className={`w-full h-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-gray-200'} mb-1`}>
                    <div className={`h-full w-1/3 rounded-full ${isMe ? 'bg-white' : 'bg-purple-500'}`}></div>
                  </div>
                  <p className="text-xs opacity-75">{msg.duration}</p>
                </div>
              </div>
            )}

            {msg.messageType === 'video' && (
              <div className="flex items-center space-x-3 min-w-48">
                <button 
                  onClick={() => setPlayingAudio(playingAudio === msg.id ? null : msg.id)}
                  className={`p-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-purple-100'}`}
                >
                  {playingAudio === msg.id ? 
                    <Pause className="w-4 h-4" /> : 
                    <Play className="w-4 h-4" />
                  }
                </button>
                <div className="flex-1">
                  <div className={`w-full h-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-gray-200'} mb-1`}>
                    <div className={`h-full w-1/3 rounded-full ${isMe ? 'bg-white' : 'bg-purple-500'}`}></div>
                  </div>
                  <p className="text-xs opacity-75">{msg.duration}</p>
                </div>
              </div>
            )}

            {msg.messageType === 'document' && (
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${isMe ? 'bg-white/20' : 'bg-gray-100'}`}>
                  <File className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium truncate">{msg.fileName}</p>
                  <p className="text-xs opacity-75">{msg.fileSize}</p>
                </div>
                <button className={`p-2 rounded-full ${isMe ? 'bg-white/20' : 'bg-gray-100'}`}>
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}

            {msg.messageType === 'location' && (
              <div>
                <div className={`p-3 rounded-lg ${isMe ? 'bg-white/20' : 'bg-gray-100'} mb-2`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span className="font-medium">Location</span>
                    {msg.location?.isLive && (
                      <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">Live</span>
                    )}
                  </div>
                  <p className="text-sm">{msg.location?.address}</p>
                </div>
                <button className="text-xs text-blue-300 hover:underline">
                  View on Maps
                </button>
              </div>
            )}

            <div className={`flex items-center justify-between mt-2 ${
              isMe ? 'text-white/80' : 'text-gray-500'
            }`}>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-medium">{msg.time}</span>
                {msg.edited && <span className="text-xs opacity-75">(edited)</span>}
                {msg.disappearAfter && (
                  <Clock className="w-3 h-3 opacity-75" />
                )}
              </div>
              <div className="flex items-center space-x-1">
                {msg.starred && <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />}
                {isMe && (
                  <div className="flex items-center">
                    {msg.status === 'sent' && <Check className="w-3 h-3" />}
                    {msg.status === 'delivered' && <CheckCheck className="w-3 h-3" />}
                    {msg.status === 'read' && <CheckCheck className="w-3 h-3 text-blue-400" />}
                  </div>
                )}
              </div>
            </div>

            {msg.reactions && Object.keys(msg.reactions).length > 0 && (
              <div className="flex space-x-1 mt-2">
                {Object.entries(msg.reactions).map(([reaction, count]) => (
                  <div key={reaction} className="bg-white/20 rounded-full px-2 py-1 text-xs flex items-center space-x-1">
                    <span>{reaction === 'heart' ? '❤️' : reaction === 'thumbsUp' ? '👍' : '😂'}</span>
                    <span>{count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message Actions Menu */}
          {selectedMessage === msg.id && (
            <div 
              className="absolute top-0 right-0 bg-white rounded-xl shadow-2xl p-2 flex flex-col space-y-1 transform -translate-y-8 z-20 min-w-max border"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="flex items-center space-x-2 p-3 hover:bg-blue-50 rounded-lg text-sm">
                <Reply className="w-4 h-4 text-blue-500" />
                <span>Reply</span>
              </button>
              <button className="flex items-center space-x-2 p-3 hover:bg-green-50 rounded-lg text-sm">
                <Forward className="w-4 h-4 text-green-500" />
                <span>Forward</span>
              </button>
              <button className="flex items-center space-x-2 p-3 hover:bg-gray-50 rounded-lg text-sm">
                <Copy className="w-4 h-4 text-gray-500" />
                <span>Copy</span>
              </button>
              <button className="flex items-center space-x-2 p-3 hover:bg-yellow-50 rounded-lg text-sm">
                <Star className="w-4 h-4 text-yellow-500" />
                <span>Star</span>
              </button>
              {isMe && (
                <>
                  <button className="flex items-center space-x-2 p-3 hover:bg-orange-50 rounded-lg text-sm">
                    <Edit3 className="w-4 h-4 text-orange-500" />
                    <span>Edit</span>
                  </button>
                  <button className="flex items-center space-x-2 p-3 hover:bg-red-50 rounded-lg text-sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                    <span>Delete</span>
                  </button>
                </>
              )}
              <div className="border-t pt-2">
                <div className="flex space-x-1">
                  <button onClick={() => addReaction(msg.id, 'heart')} className="p-2 hover:bg-gray-100 rounded-lg text-lg">❤️</button>
                  <button onClick={() => addReaction(msg.id, 'thumbsUp')} className="p-2 hover:bg-gray-100 rounded-lg text-lg">👍</button>
                  <button onClick={() => addReaction(msg.id, 'laugh')} className="p-2 hover:bg-gray-100 rounded-lg text-lg">😂</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-50 to-white">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-4 flex items-center space-x-3 shadow-xl">
        <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="relative">
          <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
            <span className="font-bold text-lg">
              {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          {chat.online && !chat.isGroup && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
          )}
          {chat.encryptionKey && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
              <Shield className="w-2 h-2 text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h2 className="font-bold text-lg">{getSurname(chat.name)}</h2>
            {chat.encryptionKey && <Shield className="w-4 h-4 text-green-300" />}
          </div>
          <p className="text-sm text-white/90">
            {chat.isGroup 
              ? `${chat.participants?.length || 0} participants`
              : chat.online 
                ? (isTyping ? 'typing...' : 'Online now')
                : 'Last seen 2 hours ago'
            }
          </p>
        </div>
        
        <div className="flex space-x-1">
          <button onClick={() => setShowSearch(!showSearch)} className="p-3 hover:bg-white/20 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button onClick={handleVideoCall} className="p-3 hover:bg-white/20 rounded-full transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button onClick={handleVoiceCall} className="p-3 hover:bg-white/20 rounded-full transition-colors">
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
            onCall={handleVoiceCall}
            onVideoCall={handleVideoCall}
          />
        </div>
      </div>

      {/* Disappearing Messages Timer */}
      {disappearingTimer && (
        <div className="p-2 bg-yellow-50 border-b text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-yellow-700">
            <Clock className="w-4 h-4" />
            <span>Messages will disappear after {disappearingTimer} minutes</span>
            <button onClick={() => setDisappearingTimer(null)} className="text-yellow-500 hover:text-yellow-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map(renderMessage)}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white shadow-md border px-4 py-3 rounded-2xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Enhanced Message Input */}
      <div className="p-4 bg-white border-t shadow-lg">
        {replyingTo && (
          <div className="mb-3 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Reply className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-blue-700">Replying to {replyingTo.senderName}</p>
                <p className="text-sm text-blue-600 truncate">{replyingTo.text}</p>
              </div>
            </div>
            <button onClick={() => setReplyingTo(null)} className="text-blue-500">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex items-center space-x-3">
          <div className="relative">
            <button 
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              className="p-3 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Plus className="w-6 h-6" />
            </button>
            
            {showAttachMenu && (
              <div className="absolute bottom-full left-0 mb-2 bg-white rounded-xl shadow-xl p-3 grid grid-cols-2 gap-2 border min-w-48">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors"
                >
                  <Camera className="w-5 h-5 mb-1" />
                  <span className="text-xs">Camera</span>
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors"
                >
                  <Paperclip className="w-5 h-5 mb-1" />
                  <span className="text-xs">File</span>
                </button>
                <button 
                  onClick={shareLocation}
                  className="flex flex-col items-center p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors"
                >
                  <MapPin className="w-5 h-5 mb-1" />
                  <span className="text-xs">Location</span>
                </button>
                <button 
                  onClick={() => setDisappearingTimer(5)}
                  className="flex flex-col items-center p-3 bg-yellow-100 text-yellow-600 rounded-xl hover:bg-yellow-200 transition-colors"
                >
                  <Clock className="w-5 h-5 mb-1" />
                  <span className="text-xs">Timer</span>
                </button>
              </div>
            )}
          </div>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="w-full px-4 py-4 bg-gray-100 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-purple-500 pr-12 transition-all"
            />
            <button 
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="absolute right-3 top-4 text-gray-500 hover:text-gray-700"
            >
              <Smile className="w-5 h-5" />
            </button>
          </div>
          
          {message.trim() ? (
            <button
              onClick={() => sendMessage()}
              className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl hover:shadow-xl transition-all duration-200 hover:scale-105"
            >
              <Send className="w-5 h-5" />
            </button>
          ) : (
            <button
              onMouseDown={startVoiceRecording}
              onMouseUp={stopVoiceRecording}
              onTouchStart={startVoiceRecording}
              onTouchEnd={stopVoiceRecording}
              className={`p-4 rounded-2xl transition-all duration-200 ${
                isRecording 
                  ? 'bg-red-500 text-white scale-105 shadow-lg' 
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
          )}
        </div>

        {isRecording && (
          <div className="mt-2 flex items-center justify-center space-x-2 text-red-500">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Recording: {formatDuration(recordingDuration)}</span>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*,.pdf,.doc,.docx"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default EnhancedChatWindow;
