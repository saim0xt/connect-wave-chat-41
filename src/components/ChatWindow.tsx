
import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, Phone, Video, Send, Plus, Mic, Heart, ThumbsUp, Laugh, Angry, MoreVertical, Reply, Forward, Star } from 'lucide-react';
import { Message, MessageReactions } from '../types/Message';

const ChatWindow = ({ chat, onBack }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hey! How are you doing?',
      sender: 'other',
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
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [showReactions, setShowReactions] = useState<number | null>(null);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef(null);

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
        status: 'sent'
      };
      setMessages([...messages, newMessage]);
      setMessage('');
      
      // Simulate typing and response
      setTimeout(() => setIsTyping(true), 1000);
      setTimeout(() => {
        setIsTyping(false);
        const response: Message = {
          id: messages.length + 2,
          text: "That sounds incredible! Can't wait to try it out! 😍",
          sender: 'other',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'read'
        };
        setMessages(prev => [...prev, response]);
      }, 3000);
    }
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
    setShowReactions(null);
  };

  const toggleStar = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, starred: !msg.starred } : msg
    ));
  };

  const handleLongPressStart = (messageId: number) => {
    const timer = setTimeout(() => {
      setSelectedMessage(messageId);
    }, 500);
    setLongPressTimer(timer);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const reactionEmojis = {
    heart: '❤️',
    thumbsUp: '👍',
    laugh: '😂',
    angry: '😠'
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return '✓';
      case 'delivered':
        return '✓✓';
      case 'read':
        return '✓✓';
      default:
        return '';
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 flex items-center space-x-3 shadow-lg">
        <button onClick={onBack} className="p-1 hover:bg-white/10 rounded">
          <ArrowDown className="w-6 h-6 rotate-90" />
        </button>
        
        <div className="relative">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="font-medium">
              {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          {chat.online && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
          )}
        </div>
        
        <div className="flex-1">
          <h2 className="font-medium">{chat.name}</h2>
          <p className="text-sm text-white/80">
            {chat.online ? 'Online' : 'Last seen 2 hours ago'}
          </p>
        </div>
        
        <div className="flex space-x-2">
          <button className="p-2 hover:bg-white/10 rounded-full">
            <Video className="w-6 h-6" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full">
            <Phone className="w-6 h-6" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full">
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Enhanced Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-xs lg:max-w-md relative group">
              <div
                className={`px-4 py-2 rounded-2xl cursor-pointer ${
                  msg.sender === 'me'
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                    : 'bg-white shadow-sm border'
                }`}
                onMouseDown={() => handleLongPressStart(msg.id)}
                onMouseUp={handleLongPressEnd}
                onMouseLeave={handleLongPressEnd}
                onTouchStart={() => handleLongPressStart(msg.id)}
                onTouchEnd={handleLongPressEnd}
                onClick={() => setShowReactions(showReactions === msg.id ? null : msg.id)}
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm flex-1">{msg.text}</p>
                  {msg.starred && (
                    <Star className="w-3 h-3 ml-2 fill-yellow-400 text-yellow-400" />
                  )}
                </div>
                
                <div className={`flex items-center justify-between mt-1 ${
                  msg.sender === 'me' ? 'text-white/80' : 'text-gray-500'
                }`}>
                  <span className="text-xs">{msg.time}</span>
                  <div className="flex items-center space-x-1">
                    {msg.sender === 'me' && (
                      <span className={`text-xs ${msg.status === 'read' ? 'text-blue-200' : ''}`}>
                        {getStatusIcon(msg.status)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Reactions */}
                {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                  <div className="flex space-x-1 mt-1">
                    {Object.entries(msg.reactions).map(([reaction, count]) => (
                      <div key={reaction} className="bg-white/20 rounded-full px-2 py-1 text-xs flex items-center space-x-1">
                        <span>{reactionEmojis[reaction as keyof MessageReactions]}</span>
                        <span>{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-lg shadow-lg p-1 flex space-x-1 transform -translate-y-8">
                <button
                  onClick={() => addReaction(msg.id, 'heart')}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Heart className="w-4 h-4 text-red-500" />
                </button>
                <button
                  onClick={() => toggleStar(msg.id)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Star className={`w-4 h-4 ${msg.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Reply className="w-4 h-4 text-blue-500" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Forward className="w-4 h-4 text-green-500" />
                </button>
              </div>

              {/* Reaction Picker */}
              {showReactions === msg.id && (
                <div className="absolute bottom-0 left-0 bg-white rounded-lg shadow-lg p-2 flex space-x-2 transform translate-y-8 z-10">
                  {Object.entries(reactionEmojis).map(([reaction, emoji]) => (
                    <button
                      key={reaction}
                      onClick={() => addReaction(msg.id, reaction as keyof MessageReactions)}
                      className="p-2 hover:bg-gray-100 rounded text-lg"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white shadow-sm border px-4 py-2 rounded-2xl">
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
      <div className="p-4 bg-white border-t">
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
            <Plus className="w-6 h-6" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="w-full px-4 py-3 bg-gray-100 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {message.trim() ? (
            <button
              onClick={sendMessage}
              className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <Send className="w-5 h-5" />
            </button>
          ) : (
            <button className="p-3 text-gray-500 hover:bg-gray-100 rounded-full">
              <Mic className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
