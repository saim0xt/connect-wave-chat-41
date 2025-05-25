
import React, { useState } from 'react';
import { BarChart3, Users, TrendingUp, Eye, Vote, Clock } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface PollOption {
  id: string;
  text: string;
  votes: number;
  voters: string[];
  percentage: number;
}

interface Poll {
  id: number;
  question: string;
  totalVotes: number;
  endTime: string;
  status: 'active' | 'ended';
  options: PollOption[];
  createdBy: string;
}

interface GroupPollAnalyticsScreenProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const GroupPollAnalyticsScreen: React.FC<GroupPollAnalyticsScreenProps> = ({ isOpen, onClose, groupName }) => {
  const [polls] = useState<Poll[]>([
    {
      id: 1,
      question: 'What should be our next team building activity?',
      totalVotes: 15,
      endTime: '2 hours left',
      status: 'active',
      createdBy: 'Alice',
      options: [
        { id: 'a', text: 'Bowling', votes: 8, voters: ['Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Frank', 'Grace', 'Henry'], percentage: 53 },
        { id: 'b', text: 'Escape Room', votes: 5, voters: ['Ivy', 'Jack', 'Kate', 'Liam', 'Mia'], percentage: 33 },
        { id: 'c', text: 'Picnic', votes: 2, voters: ['Noah', 'Olivia'], percentage: 14 }
      ]
    },
    {
      id: 2,
      question: 'Best time for weekly meetings?',
      totalVotes: 12,
      endTime: 'Ended',
      status: 'ended',
      createdBy: 'Bob',
      options: [
        { id: 'a', text: 'Monday 9 AM', votes: 7, voters: ['Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Frank', 'Grace'], percentage: 58 },
        { id: 'b', text: 'Wednesday 2 PM', votes: 3, voters: ['Henry', 'Ivy', 'Jack'], percentage: 25 },
        { id: 'c', text: 'Friday 11 AM', votes: 2, voters: ['Kate', 'Liam'], percentage: 17 }
      ]
    }
  ]);

  const [selectedPoll, setSelectedPoll] = useState<Poll | null>(null);

  const handleViewDetails = (poll: Poll) => {
    setSelectedPoll(poll);
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Poll Analytics - ${groupName}`} height="lg">
      <div className="p-4 space-y-4">
        {!selectedPoll ? (
          <>
            {/* Polls Overview */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                <p className="text-sm text-blue-700">
                  View detailed analytics for group polls
                </p>
              </div>
            </div>

            {/* Polls List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {polls.map((poll) => (
                <div
                  key={poll.id}
                  className="bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleViewDetails(poll)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900 flex-1 pr-2">{poll.question}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(poll.status)}`}>
                      {poll.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Vote className="w-3 h-3" />
                      <span>{poll.totalVotes} votes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{poll.endTime}</span>
                    </div>
                    <span>by {poll.createdBy}</span>
                  </div>
                  
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Leading: {poll.options[0]?.text} ({poll.options[0]?.percentage}%)
                    </div>
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Poll Details */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedPoll(null)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                ← Back to polls
              </button>
              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(selectedPoll.status)}`}>
                {selectedPoll.status}
              </span>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <h3 className="font-medium text-gray-900 mb-2">{selectedPoll.question}</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>{selectedPoll.totalVotes} total votes</span>
                <span>{selectedPoll.endTime}</span>
                <span>Created by {selectedPoll.createdBy}</span>
              </div>
            </div>

            {/* Poll Results */}
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {selectedPoll.options.map((option, index) => (
                <div key={option.id} className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{option.text}</span>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{option.votes} votes</div>
                      <div className="text-xs text-gray-500">{option.percentage}%</div>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full ${index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-purple-500'}`}
                      style={{ width: `${option.percentage}%` }}
                    ></div>
                  </div>
                  
                  {/* Voters */}
                  <div className="flex items-center space-x-1 flex-wrap">
                    <Users className="w-3 h-3 text-gray-400" />
                    <div className="flex flex-wrap gap-1">
                      {option.voters.slice(0, 3).map((voter, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">{voter}</span>
                      ))}
                      {option.voters.length > 3 && (
                        <span className="text-xs text-gray-500">+{option.voters.length - 3} more</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </CompactBottomSheet>
  );
};

export default GroupPollAnalyticsScreen;
