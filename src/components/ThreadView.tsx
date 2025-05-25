
import React, { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Message } from '../types/Message';
import MessageReactions from './MessageReactions';
import VoiceMessage from './VoiceMessage';

interface ThreadViewProps {
  parentMessage: Message;
  threadMessages: Message[];
  onBack: () => void;
  onSendReply: (text: string) => void;
  onReact: (messageId: number, reaction: any) => void;
}

const ThreadView: React.FC<ThreadViewProps> = ({
  parentMessage,
  threadMessages,
  onBack,
  onSendReply,
  onReact
}) => {
  const [replyText, setReplyText] = useState('');

  const handleSendReply = () => {
    if (replyText.trim()) {
      onSendReply(replyText);
      setReplyText('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Thread Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-4 flex items-center space-x-3">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h3 className="font-semibold">Thread</h3>
          <p className="text-sm opacity-90">{threadMessages.length} replies</p>
        </div>
      </div>

      {/* Parent Message */}
      <div className="p-4 border-b bg-gray-50">
        <div className="bg-white rounded-lg p-3 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">
                {parentMessage.senderName?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium text-sm">{parentMessage.senderName}</span>
                <span className="text-xs text-gray-500">{parentMessage.time}</span>
              </div>
              
              {parentMessage.messageType === 'voice' && parentMessage.voiceData ? (
                <VoiceMessage 
                  duration={parentMessage.voiceData.duration}
                  waveform={parentMessage.voiceData.waveform}
                  isOwnMessage={parentMessage.sender === 'me'}
                />
              ) : (
                <p className="text-gray-800">{parentMessage.text}</p>
              )}
              
              <MessageReactions 
                reactions={parentMessage.reactions}
                onReact={(reaction) => onReact(parentMessage.id, reaction)}
                isOwnMessage={parentMessage.sender === 'me'}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Thread Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {threadMessages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-xs lg:max-w-md">
              <div className={`px-4 py-3 rounded-2xl ${
                message.sender === 'me'
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                {message.messageType === 'voice' && message.voiceData ? (
                  <VoiceMessage 
                    duration={message.voiceData.duration}
                    waveform={message.voiceData.waveform}
                    isOwnMessage={message.sender === 'me'}
                  />
                ) : (
                  <p className="text-sm">{message.text}</p>
                )}
                
                <div className={`flex items-center justify-between mt-2 ${
                  message.sender === 'me' ? 'text-white/80' : 'text-gray-500'
                }`}>
                  <span className="text-xs">{message.time}</span>
                </div>
              </div>
              
              <MessageReactions 
                reactions={message.reactions}
                onReact={(reaction) => onReact(message.id, reaction)}
                isOwnMessage={message.sender === 'me'}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Reply Input */}
      <div className="p-4 bg-white border-t">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
            placeholder="Reply to thread..."
            className="flex-1 px-4 py-3 bg-gray-100 rounded-full border-none outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleSendReply}
            disabled={!replyText.trim()}
            className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
