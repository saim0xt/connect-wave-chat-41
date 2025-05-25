
import React, { useState } from 'react';
import { ArrowLeft, Send, MoreVertical, Users } from 'lucide-react';
import { Message } from '../types/Message';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface ThreadViewProps {
  isOpen: boolean;
  onClose: () => void;
  originalMessage: Message;
  chatName: string;
}

const ThreadView: React.FC<ThreadViewProps> = ({ isOpen, onClose, originalMessage, chatName }) => {
  const [newReply, setNewReply] = useState('');
  const [threadMessages, setThreadMessages] = useState<Message[]>([
    {
      id: Date.now(),
      text: "This is great! Let's discuss this further.",
      sender: 'other',
      senderName: 'Sarah',
      time: '2:30 PM',
      status: 'read'
    },
    {
      id: Date.now() + 1,
      text: "I agree, we should move forward with this approach.",
      sender: 'me',
      time: '2:32 PM',
      status: 'read'
    }
  ]);

  const handleSendReply = () => {
    if (!newReply.trim()) return;

    const reply: Message = {
      id: Date.now(),
      text: newReply,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setThreadMessages(prev => [...prev, reply]);
    setNewReply('');
    console.log('Thread reply sent:', newReply);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <DialogTitle className="flex items-center space-x-3">
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <span className="text-lg font-semibold">Thread in {chatName}</span>
              <p className="text-sm text-gray-600 mt-1">{threadMessages.length + 1} replies</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Original Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {originalMessage.senderName?.charAt(0) || 'U'}
                </span>
              </div>
              <span className="font-medium text-gray-900">{originalMessage.senderName || 'User'}</span>
              <span className="text-sm text-gray-500">{originalMessage.time}</span>
            </div>
            <p className="text-gray-800">{originalMessage.text}</p>
          </div>

          {/* Thread Replies */}
          {threadMessages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.sender === 'me' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                  : 'bg-gray-100 text-gray-900'
              }`}>
                {message.sender === 'other' && (
                  <p className="text-xs font-medium mb-1 opacity-80">{message.senderName}</p>
                )}
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Input */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              placeholder="Reply in thread..."
              className="flex-1 px-4 py-3 bg-white border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
            />
            <button
              onClick={handleSendReply}
              disabled={!newReply.trim()}
              className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ThreadView;
