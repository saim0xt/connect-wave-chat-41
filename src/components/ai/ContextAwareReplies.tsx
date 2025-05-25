
import React, { useState } from 'react';
import { MessageSquare, Zap, ThumbsUp, Copy } from 'lucide-react';

interface ReplyProp {
  text: string;
  tone: 'casual' | 'professional' | 'friendly' | 'formal';
  confidence: number;
}

const ContextAwareReplies: React.FC = () => {
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [suggestions] = useState<ReplyProp[]>([
    { text: "Sounds great! Let me know when you're ready.", tone: 'casual', confidence: 94 },
    { text: "That works perfectly for me. Thank you!", tone: 'friendly', confidence: 89 },
    { text: "I'll be there. Looking forward to it!", tone: 'casual', confidence: 92 },
    { text: "Acknowledged. I will make the necessary arrangements.", tone: 'formal', confidence: 87 }
  ]);

  const getToneColor = (tone: string) => {
    switch (tone) {
      case 'casual': return 'bg-blue-100 text-blue-800';
      case 'professional': return 'bg-purple-100 text-purple-800';
      case 'friendly': return 'bg-green-100 text-green-800';
      case 'formal': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleUseSuggestion = (suggestion: ReplyProp) => {
    console.log('Using suggestion:', suggestion.text);
    setShowSuggestions(false);
  };

  const handleCopySuggestion = (text: string) => {
    navigator.clipboard.writeText(text);
    console.log('Copied to clipboard:', text);
  };

  if (!showSuggestions) return null;

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-3 mb-3">
      <div className="flex items-center space-x-2 mb-3">
        <Zap className="w-4 h-4 text-purple-500" />
        <span className="text-sm font-semibold text-gray-800">AI Smart Replies</span>
        <button
          onClick={() => setShowSuggestions(false)}
          className="text-xs text-gray-500 hover:text-gray-700 ml-auto"
        >
          Dismiss
        </button>
      </div>
      
      <div className="space-y-2">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-2 hover:border-purple-300 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-xs px-2 py-0.5 rounded ${getToneColor(suggestion.tone)}`}>
                {suggestion.tone}
              </span>
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleCopySuggestion(suggestion.text)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                  title="Copy"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <span className="text-xs text-gray-500">{suggestion.confidence}%</span>
              </div>
            </div>
            <button
              onClick={() => handleUseSuggestion(suggestion)}
              className="text-sm text-gray-700 hover:text-gray-900 text-left w-full"
            >
              {suggestion.text}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContextAwareReplies;
