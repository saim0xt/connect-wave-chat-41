
import React, { useState } from 'react';
import { BarChart3, Users, Clock, Check } from 'lucide-react';

interface PollOption {
  id: string;
  text: string;
  votes: number;
  voters: string[];
}

interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  multipleChoice: boolean;
  expiresAt?: string;
  createdBy: string;
  totalVotes: number;
}

interface PollDisplayProps {
  poll: Poll;
  onVote: (pollId: string, optionId: string) => void;
  currentUser: string;
}

const PollDisplay: React.FC<PollDisplayProps> = ({ poll, onVote, currentUser = 'You' }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [hasVoted, setHasVoted] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleOptionSelect = (optionId: string) => {
    if (hasVoted) return;

    if (poll.multipleChoice) {
      setSelectedOptions(prev => 
        prev.includes(optionId) 
          ? prev.filter(id => id !== optionId)
          : [...prev, optionId]
      );
    } else {
      setSelectedOptions([optionId]);
    }
  };

  const handleVote = () => {
    if (selectedOptions.length === 0) return;

    selectedOptions.forEach(optionId => {
      onVote(poll.id, optionId);
    });
    
    setHasVoted(true);
    console.log('Poll vote submitted:', { pollId: poll.id, options: selectedOptions });
  };

  const getPercentage = (votes: number) => {
    return poll.totalVotes > 0 ? Math.round((votes / poll.totalVotes) * 100) : 0;
  };

  const isExpired = poll.expiresAt ? new Date(poll.expiresAt) < new Date() : false;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-md">
      {/* Poll Header */}
      <div className="flex items-center space-x-2 mb-3">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-gray-900">Poll by {poll.createdBy}</span>
      </div>

      {/* Question */}
      <h3 className="font-semibold text-gray-900 mb-4">{poll.question}</h3>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {poll.options.map((option) => {
          const percentage = getPercentage(option.votes);
          const isSelected = selectedOptions.includes(option.id);
          const userVoted = option.voters.includes(currentUser);

          return (
            <div key={option.id} className="relative">
              <button
                onClick={() => handleOptionSelect(option.id)}
                disabled={hasVoted || isExpired}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  isSelected && !hasVoted 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 hover:bg-gray-50'
                } ${(hasVoted || isExpired) ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <span>{option.text}</span>
                    {userVoted && <Check className="w-4 h-4 text-green-600" />}
                  </span>
                  {(hasVoted || showAnalytics) && (
                    <span className="text-sm font-medium text-gray-600">
                      {percentage}% ({option.votes})
                    </span>
                  )}
                </div>
                
                {/* Progress bar */}
                {(hasVoted || showAnalytics) && (
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Vote Button */}
      {!hasVoted && !isExpired && (
        <button
          onClick={handleVote}
          disabled={selectedOptions.length === 0}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Vote{poll.multipleChoice && selectedOptions.length > 1 ? ` (${selectedOptions.length})` : ''}
        </button>
      )}

      {/* Poll Info */}
      <div className="flex items-center justify-between text-sm text-gray-500 mt-3 pt-3 border-t">
        <button 
          onClick={() => setShowAnalytics(!showAnalytics)}
          className="flex items-center space-x-1 hover:text-gray-700"
        >
          <Users className="w-4 h-4" />
          <span>{poll.totalVotes} votes</span>
        </button>
        
        {poll.expiresAt && (
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>
              {isExpired ? 'Expired' : `Expires ${new Date(poll.expiresAt).toLocaleDateString()}`}
            </span>
          </div>
        )}
      </div>

      {poll.multipleChoice && (
        <p className="text-xs text-gray-500 mt-2">Multiple answers allowed</p>
      )}
    </div>
  );
};

export default PollDisplay;
