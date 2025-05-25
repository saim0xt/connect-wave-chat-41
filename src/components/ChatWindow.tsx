import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, Phone, Video, Send, Plus, Mic, Heart, ThumbsUp, Laugh, Angry, MoreVertical, Reply, Forward, Star, Edit3, Trash2, Copy, Search, Paperclip, Camera, MapPin, Smile, X, Check, CheckCheck } from 'lucide-react';
import { Message, MessageReactions, Chat } from '../types/Message';
import ChatOptionsMenu from './ChatOptionsMenu';
import CallingInterface from './CallingInterface';
import ContextAwareReplies from './ai/ContextAwareReplies';

interface ChatWindowProps {
  chat: Chat;
  onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chat, onBack }) => {
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showSmartReplies, setShowSmartReplies] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hey! How are you doing?',
      sender: 'other',
      senderName: chat.isGroup ? 'Alice' : chat.name,
      time: '10:30',
      status: 'read',
      reactions: { heart: 1 }
    },
    {
      id: 2,
      text: "I'm doing great! Just finished a big project at work.",
      sender: 'me',
      time: '10:32',
      status: 'read'
    },
    {
      id: 3,
      text: "That's awesome! What kind of project was it?",
      sender: 'other',
      senderName: chat.isGroup ? 'Bob' : chat.name,
      time: '10:33',
      status: 'read',
      reactions: { thumbsUp: 2 }
    },
    {
      id: 4,
      text: 'It was a mobile messaging app actually. Really excited about how it turned out! 🎉',
      sender: 'me',
      time: '10:35',
      status: 'delivered',
      starred: true
    },
    {
      id: 5,
      text: 'Wow, that sounds incredible! Can you show us some screenshots?',
      sender: 'other',
      senderName: chat.isGroup ? 'Charlie' : chat.name,
      time: '10:36',
      status: 'read'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [editingMessage, setEditingMessage] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [showCalling, setShowCalling] = useState(false);
  const [callingType, setCallingType] = useState<'voice' | 'video'>('voice');
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check if we should show smart replies based on the last message
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.sender === 'other') {
      setShowSmartReplies(true);
      // Auto-hide smart replies after 10 seconds
      const timer = setTimeout(() => {
        setShowSmartReplies(false);
      }, 10000);
      return () => clearTimeout(timer);
    } else {
      setShowSmartReplies(false);
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: message,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
        replyTo: replyingTo?.id
      };
      setMessages([...messages, newMessage]);
      setMessage('');
      setReplyingTo(null);
      setShowAttachMenu(false);
      setShowSmartReplies(false); // Hide smart replies when user sends a message
      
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
      
      // Simulate typing and response
      setTimeout(() => setIsTyping(true), 3000);
      setTimeout(() => {
        setIsTyping(false);
        const response: Message = {
          id: messages.length + 2,
          text: "Amazing work! Looking forward to trying it out! 😍",
          sender: 'other',
          senderName: chat.isGroup ? 'Alice' : chat.name,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'read'
        };
        setMessages(prev => [...prev, response]);
      }, 5000);
    }
  };

  const useSuggestedReply = (suggestedText: string) => {
    setMessage(suggestedText);
    setShowSmartReplies(false);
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

  const toggleStar = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, starred: !msg.starred } : msg
    ));
    setSelectedMessage(null);
  };

  const startEdit = (messageId: number, currentText: string) => {
    setEditingMessage(messageId);
    setEditText(currentText);
    setSelectedMessage(null);
  };

  const saveEdit = () => {
    if (editingMessage && editText.trim()) {
      setMessages(prev => prev.map(msg => 
        msg.id === editingMessage 
          ? { 
              ...msg, 
              text: editText, 
              edited: true, 
              editedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            } 
          : msg
      ));
    }
    setEditingMessage(null);
    setEditText('');
  };

  const deleteMessage = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { 
            ...msg, 
            deleted: true, 
            text: 'This message was deleted',
            deletedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          } 
        : msg
    ));
    setSelectedMessage(null);
  };

  const replyToMessage = (msg: Message) => {
    setReplyingTo(msg);
    setSelectedMessage(null);
  };

  const forwardMessage = (messageId: number) => {
    console.log('Forward message:', messageId);
    setSelectedMessage(null);
  };

  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    setSelectedMessage(null);
  };

  const filteredMessages = searchQuery 
    ? messages.filter(msg => 
        msg.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (msg.senderName && msg.senderName.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : messages;

  const reactionEmojis = {
    heart: '❤️',
    thumbsUp: '👍',
    laugh: '😂',
    angry: '😠',
    wow: '😮',
    sad: '😢'
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <Check className="w-3 h-3" />;
      case 'delivered':
        return <CheckCheck className="w-3 h-3" />;
      case 'read':
        return <CheckCheck className="w-3 h-3 text-blue-400" />;
      default:
        return null;
    }
  };

  const getRepliedMessage = (replyId: number) => {
    return messages.find(msg => msg.id === replyId);
  };

  const handleVoiceCall = () => {
    console.log('Starting voice call with', chat.name);
    setCallingType('voice');
    setShowCalling(true);
    setIsIncomingCall(false);
  };

  const handleVideoCall = () => {
    console.log('Starting video call with', chat.name);
    setCallingType('video');
    setShowCalling(true);
    setIsIncomingCall(false);
  };

  const handleEndCall = () => {
    console.log('Call ended');
    setShowCalling(false);
    setIsIncomingCall(false);
  };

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

  if (showCalling) {
    return (
      <CallingInterface
        contact={{ name: chat.name, avatar: chat.avatar }}
        isVideo={callingType === 'video'}
        isIncoming={isIncomingCall}
        onEndCall={handleEndCall}
        onAcceptCall={() => setIsIncomingCall(false)}
        onDeclineCall={handleEndCall}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-50 to-white">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-4 flex items-center space-x-3 shadow-xl">
        <button 
          onClick={onBack} 
          className="p-2 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
        >
          <ArrowDown className="w-6 h-6 rotate-90" />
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
          {chat.isGroup && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white">
              <span className="text-white text-xs font-bold">G</span>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <h2 className="font-bold text-lg">{chat.name}</h2>
          <p className="text-sm text-white/90">
            {chat.isGroup 
              ? `${chat.participants?.length || 0} participants`
              : chat.online 
                ? 'Online now' 
                : 'Last seen 2 hours ago'
            }
          </p>
        </div>
        
        <div className="flex space-x-1">
          <button 
            onClick={() => setShowSearch(!showSearch)}
            className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
          >
            <Search className="w-5 h-5" />
          </button>
          <button 
            onClick={handleVideoCall}
            className="p-3 hover:bg-white/20 rounded-full transition-colors touch-manipulation active:scale-95"
          >
            <Video className="w-5 h-5" />
          </button>
          <button 
            onClick={handleVoiceCall}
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
            onCall={handleVoiceCall}
            onVideoCall={handleVideoCall}
          />
        </div>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="p-4 bg-purple-50 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages..."
              className="w-full pl-10 pr-10 py-3 bg-white rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
            <button 
              onClick={() => {setShowSearch(false); setSearchQuery('');}}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 touch-manipulation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Reply Banner */}
      {replyingTo && (
        <div className="p-4 bg-blue-50 border-b border-blue-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Reply className="w-4 h-4 text-blue-500" />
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
            className="p-2 text-blue-500 hover:bg-blue-100 rounded-full touch-manipulation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-xs lg:max-w-md relative group">
              {/* Reply Reference */}
              {msg.replyTo && (
                <div className="mb-2 ml-4">
                  <div className="bg-gray-100 border-l-4 border-purple-500 p-2 rounded text-xs">
                    <p className="font-medium text-gray-600">
                      {getRepliedMessage(msg.replyTo)?.senderName || 'Contact'}
                    </p>
                    <p className="text-gray-500 truncate">
                      {getRepliedMessage(msg.replyTo)?.deleted 
                        ? 'This message was deleted' 
                        : getRepliedMessage(msg.replyTo)?.text
                      }
                    </p>
                  </div>
                </div>
              )}

              {editingMessage === msg.id ? (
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
                <div
                  className={`px-4 py-3 rounded-2xl cursor-pointer transition-all duration-200 ${
                    msg.sender === 'me'
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white shadow-md border hover:shadow-lg'
                  } ${msg.deleted ? 'opacity-60 italic' : ''} touch-manipulation active:scale-95`}
                  onClick={() => setSelectedMessage(selectedMessage === msg.id ? null : msg.id)}
                >
                  {/* Group sender name */}
                  {chat.isGroup && msg.sender === 'other' && (
                    <p className="text-xs font-bold mb-1 text-purple-200">
                      {msg.senderName}
                    </p>
                  )}

                  <div className="flex items-start justify-between">
                    <p className="text-sm flex-1 leading-relaxed">{msg.text}</p>
                    <div className="flex items-center space-x-1 ml-2">
                      {msg.starred && (
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      )}
                      {msg.forwarded && (
                        <Forward className="w-3 h-3 text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className={`flex items-center justify-between mt-2 ${
                    msg.sender === 'me' ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs font-medium">{msg.time}</span>
                      {msg.edited && (
                        <span className="text-xs opacity-75">(edited)</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      {msg.sender === 'me' && getStatusIcon(msg.status)}
                    </div>
                  </div>

                  {/* Reactions */}
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="flex space-x-1 mt-2">
                      {Object.entries(msg.reactions).map(([reaction, count]) => (
                        <div key={reaction} className="bg-white/20 rounded-full px-2 py-1 text-xs flex items-center space-x-1 backdrop-blur-sm">
                          <span>{reactionEmojis[reaction as keyof MessageReactions]}</span>
                          <span>{count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Message Actions Menu */}
              {selectedMessage === msg.id && (
                <div className="absolute top-0 right-0 bg-white rounded-xl shadow-2xl p-2 flex flex-col space-y-1 transform -translate-y-8 z-20 min-w-max border">
                  <button
                    onClick={() => replyToMessage(msg)}
                    className="flex items-center space-x-2 p-3 hover:bg-blue-50 rounded-lg text-sm transition-colors touch-manipulation"
                  >
                    <Reply className="w-4 h-4 text-blue-500" />
                    <span>Reply</span>
                  </button>
                  <button
                    onClick={() => forwardMessage(msg.id)}
                    className="flex items-center space-x-2 p-3 hover:bg-green-50 rounded-lg text-sm transition-colors touch-manipulation"
                  >
                    <Forward className="w-4 h-4 text-green-500" />
                    <span>Forward</span>
                  </button>
                  <button
                    onClick={() => copyMessage(msg.text)}
                    className="flex items-center space-x-2 p-3 hover:bg-gray-50 rounded-lg text-sm transition-colors touch-manipulation"
                  >
                    <Copy className="w-4 h-4 text-gray-500" />
                    <span>Copy</span>
                  </button>
                  <button
                    onClick={() => toggleStar(msg.id)}
                    className="flex items-center space-x-2 p-3 hover:bg-yellow-50 rounded-lg text-sm transition-colors touch-manipulation"
                  >
                    <Star className={`w-4 h-4 ${msg.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                    <span>{msg.starred ? 'Unstar' : 'Star'}</span>
                  </button>
                  {msg.sender === 'me' && !msg.deleted && (
                    <button
                      onClick={() => startEdit(msg.id, msg.text)}
                      className="flex items-center space-x-2 p-3 hover:bg-orange-50 rounded-lg text-sm transition-colors touch-manipulation"
                    >
                      <Edit3 className="w-4 h-4 text-orange-500" />
                      <span>Edit</span>
                    </button>
                  )}
                  {msg.sender === 'me' && (
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className="flex items-center space-x-2 p-3 hover:bg-red-50 rounded-lg text-sm transition-colors touch-manipulation"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                      <span>Delete</span>
                    </button>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex space-x-1">
                      {Object.entries(reactionEmojis).map(([reaction, emoji]) => (
                        <button
                          key={reaction}
                          onClick={() => addReaction(msg.id, reaction as keyof MessageReactions)}
                          className="p-2 hover:bg-gray-100 rounded-lg text-lg transition-colors touch-manipulation"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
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

      {/* Contextual Smart Replies */}
      {showSmartReplies && (
        <div className="px-4 pt-2 bg-gradient-to-b from-purple-50 to-white border-t border-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-purple-700">Smart Replies</span>
            <button 
              onClick={() => setShowSmartReplies(false)}
              className="text-purple-400 hover:text-purple-600 touch-manipulation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2 mb-3">
            {['Sounds great! 👍', 'Thanks for letting me know', 'Sure, I can help with that'].map((reply, index) => (
              <button
                key={index}
                onClick={() => useSuggestedReply(reply)}
                className="w-full text-left bg-white border border-purple-200 rounded-lg px-3 py-2 text-sm hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 text-gray-700 touch-manipulation"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Message Input */}
      <div className="p-4 bg-white border-t shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <button 
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              className="p-3 text-gray-500 hover:bg-gray-100 rounded-full transition-colors touch-manipulation active:scale-95"
            >
              <Plus className="w-6 h-6" />
            </button>
            
            {showAttachMenu && (
              <div className="absolute bottom-full left-0 mb-2 bg-white rounded-xl shadow-xl p-3 flex space-x-2 border">
                <button 
                  onClick={() => setShowAttachMenu(false)}
                  className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors touch-manipulation"
                >
                  <Camera className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setShowAttachMenu(false)}
                  className="p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors touch-manipulation"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setShowAttachMenu(false)}
                  className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors touch-manipulation"
                >
                  <MapPin className="w-5 h-5" />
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
            <button className="absolute right-3 top-4 text-gray-500 hover:text-gray-700 touch-manipulation">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          
          {message.trim() ? (
            <button
              onClick={sendMessage}
              className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl hover:shadow-xl transition-all duration-200 hover:scale-105 touch-manipulation active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          ) : (
            <button className="p-4 text-gray-500 hover:bg-gray-100 rounded-2xl transition-colors touch-manipulation active:scale-95">
              <Mic className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
