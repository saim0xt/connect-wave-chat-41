
import React, { useState } from 'react';
import { MessageSquare, Plus, Users, Clock, ChevronRight, X } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface Thread {
  id: number;
  title: string;
  description: string;
  participants: number;
  lastMessage: string;
  lastActivity: string;
  unreadCount: number;
  createdBy: string;
}

interface GroupThreadsScreenProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const GroupThreadsScreen: React.FC<GroupThreadsScreenProps> = ({ isOpen, onClose, groupName }) => {
  const [threads, setThreads] = useState<Thread[]>([
    {
      id: 1,
      title: 'Project Planning',
      description: 'Discussion about upcoming project milestones',
      participants: 8,
      lastMessage: 'Let\'s schedule the next review',
      lastActivity: '2 min ago',
      unreadCount: 3,
      createdBy: 'Alice'
    },
    {
      id: 2,
      title: 'Weekend Plans',
      description: 'Planning for the team outing',
      participants: 12,
      lastMessage: 'The venue looks perfect!',
      lastActivity: '15 min ago',
      unreadCount: 0,
      createdBy: 'Bob'
    }
  ]);
  const [showCreateThread, setShowCreateThread] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadDescription, setNewThreadDescription] = useState('');

  const handleCreateThread = () => {
    if (!newThreadTitle.trim()) return;
    
    const newThread: Thread = {
      id: Date.now(),
      title: newThreadTitle.trim(),
      description: newThreadDescription.trim(),
      participants: 1,
      lastMessage: 'Thread created',
      lastActivity: 'now',
      unreadCount: 0,
      createdBy: 'You'
    };
    
    setThreads([newThread, ...threads]);
    setNewThreadTitle('');
    setNewThreadDescription('');
    setShowCreateThread(false);
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Threads - ${groupName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Create Thread Button */}
        <button
          onClick={() => setShowCreateThread(true)}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Thread</span>
        </button>

        {/* Create Thread Form */}
        {showCreateThread && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">New Thread</h3>
              <button
                onClick={() => setShowCreateThread(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              value={newThreadTitle}
              onChange={(e) => setNewThreadTitle(e.target.value)}
              placeholder="Thread title..."
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <textarea
              value={newThreadDescription}
              onChange={(e) => setNewThreadDescription(e.target.value)}
              placeholder="Description (optional)..."
              rows={2}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex space-x-2">
              <button
                onClick={handleCreateThread}
                disabled={!newThreadTitle.trim()}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Create
              </button>
              <button
                onClick={() => setShowCreateThread(false)}
                className="flex-1 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Threads List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {threads.map((thread) => (
            <div
              key={thread.id}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => console.log('Open thread:', thread.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-gray-900 truncate">{thread.title}</h4>
                    {thread.unreadCount > 0 && (
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 flex items-center justify-center">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                  {thread.description && (
                    <p className="text-sm text-gray-600 mt-1 truncate">{thread.description}</p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{thread.participants}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{thread.lastActivity}</span>
                    </div>
                    <span>by {thread.createdBy}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 truncate">{thread.lastMessage}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0 ml-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default GroupThreadsScreen;
