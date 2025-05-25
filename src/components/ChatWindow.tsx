
import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, Phone, Video, Send, Plus, Mic, Heart, ThumbsUp, Laugh, Angry, MoreVertical, Reply, Forward, Star, Edit3, Trash2, Copy, Search, Paperclip, Camera, MapPin, Smile, X } from 'lucide-react';
import { Message, MessageReactions, Chat } from '../types/Message';

interface ChatWindowProps {
  chat: Chat;
  onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chat, onBack }) => {
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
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
  const [showReactions, setShowReactions] = useState<number | null>(null);
  const [editingMessage, setEditingMessage] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
    // Implementation for forwarding would go here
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
        return '✓';
      case 'delivered':
        return '✓✓';
      case 'read':
        return '✓✓';
      default:
        return '';
    }
  };

  const getRepliedMessage = (replyId: number) => {
    return messages.find(msg => msg.id === replyId);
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
          {chat.online && !chat.isGroup && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
          )}
          {chat.isGroup && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-blue-400 rounded-full flex items-center justify-center border-2 border-white">
              <span className="text-white text-xs">G</span>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <h2 className="font-medium">{chat.name}</h2>
          <p className="text-sm text-white/80">
            {chat.isGroup 
              ? `${chat.participants?.length || 0} participants`
              : chat.online 
                ? 'Online' 
                : 'Last seen 2 hours ago'
            }
          </p>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowSearch(!showSearch)}
            className="p-2 hover:bg-white/10 rounded-full"
          >
            <Search className="w-6 h-6" />
          </button>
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

      {/* Search Bar */}
      {showSearch && (
        <div className="p-3 bg-gray-50 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages..."
              className="w-full pl-10 pr-4 py-2 bg-white rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              onClick={() => {setShowSearch(false); setSearchQuery('');}}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Reply Banner */}
      {replyingTo && (
        <div className="p-3 bg-blue-50 border-b border-blue-200 flex items-center justify-between">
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
            className="p-1 text-blue-500 hover:bg-blue-100 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Enhanced Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {filteredMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-xs lg:max-w-md relative group">
              {/* Reply Reference */}
              {msg.replyTo && (
                <div className="mb-1 ml-4">
                  <div className="bg-gray-100 border-l-4 border-blue-500 p-2 rounded text-xs">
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
                <div className="bg-gray-100 p-3 rounded-2xl">
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 border rounded"
                    onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                    autoFocus
                  />
                  <div className="flex space-x-2 mt-2">
                    <button 
                      onClick={saveEdit}
                      className="px-3 py-1 bg-blue-500 text-white rounded text-xs"
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => setEditingMessage(null)}
                      className="px-3 py-1 bg-gray-500 text-white rounded text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`px-4 py-2 rounded-2xl cursor-pointer ${
                    msg.sender === 'me'
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                      : 'bg-white shadow-sm border'
                  } ${msg.deleted ? 'opacity-60 italic' : ''}`}
                  onClick={() => setSelectedMessage(selectedMessage === msg.id ? null : msg.id)}
                >
                  {/* Group sender name */}
                  {chat.isGroup && msg.sender === 'other' && (
                    <p className="text-xs font-medium mb-1 text-blue-600">
                      {msg.senderName}
                    </p>
                  )}

                  <div className="flex items-start justify-between">
                    <p className="text-sm flex-1">{msg.text}</p>
                    <div className="flex items-center space-x-1 ml-2">
                      {msg.starred && (
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      )}
                      {msg.forwarded && (
                        <Forward className="w-3 h-3 text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className={`flex items-center justify-between mt-1 ${
                    msg.sender === 'me' ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs">{msg.time}</span>
                      {msg.edited && (
                        <span className="text-xs opacity-75">(edited)</span>
                      )}
                    </div>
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
              )}

              {/* Message Actions Menu */}
              {selectedMessage === msg.id && (
                <div className="absolute top-0 right-0 bg-white rounded-lg shadow-lg p-2 flex flex-col space-y-1 transform -translate-y-8 z-20 min-w-max">
                  <button
                    onClick={() => replyToMessage(msg)}
                    className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                  >
                    <Reply className="w-4 h-4 text-blue-500" />
                    <span>Reply</span>
                  </button>
                  <button
                    onClick={() => forwardMessage(msg.id)}
                    className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                  >
                    <Forward className="w-4 h-4 text-green-500" />
                    <span>Forward</span>
                  </button>
                  <button
                    onClick={() => copyMessage(msg.text)}
                    className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                  >
                    <Copy className="w-4 h-4 text-gray-500" />
                    <span>Copy</span>
                  </button>
                  <button
                    onClick={() => toggleStar(msg.id)}
                    className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                  >
                    <Star className={`w-4 h-4 ${msg.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                    <span>{msg.starred ? 'Unstar' : 'Star'}</span>
                  </button>
                  {msg.sender === 'me' && !msg.deleted && (
                    <button
                      onClick={() => startEdit(msg.id, msg.text)}
                      className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                    >
                      <Edit3 className="w-4 h-4 text-orange-500" />
                      <span>Edit</span>
                    </button>
                  )}
                  {msg.sender === 'me' && (
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded text-sm"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                      <span>Delete</span>
                    </button>
                  )}
                  <div className="border-t pt-1">
                    <div className="flex space-x-1">
                      {Object.entries(reactionEmojis).map(([reaction, emoji]) => (
                        <button
                          key={reaction}
                          onClick={() => addReaction(msg.id, reaction as keyof MessageReactions)}
                          className="p-1 hover:bg-gray-100 rounded text-lg"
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
          <div className="relative">
            <button 
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
            >
              <Plus className="w-6 h-6" />
            </button>
            
            {showAttachMenu && (
              <div className="absolute bottom-full left-0 mb-2 bg-white rounded-lg shadow-lg p-2 flex space-x-2">
                <button className="p-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                  <Camera className="w-5 h-5" />
                </button>
                <button className="p-3 bg-green-100 text-green-600 rounded-lg hover:bg-green-200">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200">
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
              className="w-full px-4 py-3 bg-gray-100 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
            />
            <button className="absolute right-3 top-3 text-gray-500 hover:text-gray-700">
              <Smile className="w-5 h-5" />
            </button>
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
