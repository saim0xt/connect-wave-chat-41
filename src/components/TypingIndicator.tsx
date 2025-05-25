
import React from 'react';

interface TypingIndicatorProps {
  userName?: string;
  isGroup?: boolean;
  typingUsers?: string[];
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ 
  userName, 
  isGroup = false, 
  typingUsers = [] 
}) => {
  const getTypingText = () => {
    if (isGroup && typingUsers.length > 0) {
      if (typingUsers.length === 1) {
        return `${typingUsers[0]} is typing...`;
      } else if (typingUsers.length === 2) {
        return `${typingUsers[0]} and ${typingUsers[1]} are typing...`;
      } else {
        return `${typingUsers[0]} and ${typingUsers.length - 1} others are typing...`;
      }
    }
    return `${userName || 'Contact'} is typing...`;
  };

  if (isGroup && typingUsers.length === 0) return null;
  if (!isGroup && !userName) return null;

  return (
    <div className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-500">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
      <span>{getTypingText()}</span>
    </div>
  );
};

export default TypingIndicator;
