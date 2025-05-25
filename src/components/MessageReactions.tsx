
import React, { useState } from 'react';
import { Heart, ThumbsUp, Laugh, Frown, Eye, Meh } from 'lucide-react';
import { MessageReactions as IMessageReactions } from '../types/Message';

interface MessageReactionsProps {
  reactions?: IMessageReactions;
  onReact: (reaction: keyof IMessageReactions) => void;
  isOwnMessage?: boolean;
}

const MessageReactions: React.FC<MessageReactionsProps> = ({ 
  reactions = {}, 
  onReact,
  isOwnMessage = false 
}) => {
  const [showReactionPicker, setShowReactionPicker] = useState(false);

  const reactionOptions = [
    { key: 'heart' as keyof IMessageReactions, emoji: '❤️', icon: Heart, color: 'text-red-500' },
    { key: 'thumbsUp' as keyof IMessageReactions, emoji: '👍', icon: ThumbsUp, color: 'text-blue-500' },
    { key: 'laugh' as keyof IMessageReactions, emoji: '😂', icon: Laugh, color: 'text-yellow-500' },
    { key: 'angry' as keyof IMessageReactions, emoji: '😠', icon: Frown, color: 'text-red-600' },
    { key: 'wow' as keyof IMessageReactions, emoji: '😮', icon: Eye, color: 'text-purple-500' },
    { key: 'sad' as keyof IMessageReactions, emoji: '😢', icon: Meh, color: 'text-gray-500' },
  ];

  const handleReact = (reactionKey: keyof IMessageReactions) => {
    onReact(reactionKey);
    setShowReactionPicker(false);
  };

  const totalReactions = Object.values(reactions).reduce((sum, count) => sum + (count || 0), 0);

  return (
    <div className="relative">
      {/* Quick reaction button */}
      <button
        onClick={() => setShowReactionPicker(!showReactionPicker)}
        className={`text-xs px-2 py-1 rounded-full transition-colors ${
          isOwnMessage 
            ? 'text-white/70 hover:text-white hover:bg-white/20' 
            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
        }`}
      >
        {totalReactions > 0 ? `+${totalReactions}` : '+'}
      </button>

      {/* Reaction picker */}
      {showReactionPicker && (
        <div className={`absolute ${isOwnMessage ? 'right-0' : 'left-0'} bottom-full mb-2 bg-white rounded-lg shadow-xl border p-2 flex space-x-1 z-20`}>
          {reactionOptions.map(({ key, emoji, color }) => (
            <button
              key={key}
              onClick={() => handleReact(key)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-lg"
              title={key}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Display existing reactions */}
      {totalReactions > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {Object.entries(reactions).map(([key, count]) => {
            if (!count || count === 0) return null;
            const reaction = reactionOptions.find(r => r.key === key);
            return (
              <div
                key={key}
                className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                  isOwnMessage ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                <span>{reaction?.emoji}</span>
                <span>{count}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MessageReactions;
