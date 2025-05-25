
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Bot, Plus, Edit, Trash2, Toggle } from 'lucide-react';
import { Chat } from '../../types/Message';

interface AutoReplyScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
}

const AutoReplyScreen: React.FC<AutoReplyScreenProps> = ({ isOpen, onClose, chat }) => {
  const [autoReplies, setAutoReplies] = useState([
    { id: 1, trigger: 'hello', response: 'Hi there! How can I help you?', active: true },
    { id: 2, trigger: 'thanks', response: 'You\'re welcome! Happy to help.', active: true },
    { id: 3, trigger: 'meeting', response: 'I\'m currently in a meeting. I\'ll get back to you soon!', active: false },
  ]);
  const [newTrigger, setNewTrigger] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddReply = () => {
    if (newTrigger && newResponse) {
      setAutoReplies([...autoReplies, {
        id: Date.now(),
        trigger: newTrigger,
        response: newResponse,
        active: true
      }]);
      setNewTrigger('');
      setNewResponse('');
      setShowAddForm(false);
    }
  };

  const handleToggleReply = (id: number) => {
    setAutoReplies(autoReplies.map(reply => 
      reply.id === id ? { ...reply, active: !reply.active } : reply
    ));
  };

  const handleDeleteReply = (id: number) => {
    setAutoReplies(autoReplies.filter(reply => reply.id !== id));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-indigo-600" />
            <span>Auto Reply</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="text-sm text-gray-600">
            Set up automatic replies for <span className="font-medium">{chat.name}</span>
          </div>
          
          <div className="space-y-3">
            {autoReplies.map((reply) => (
              <div key={reply.id} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="font-medium text-sm">Trigger: "{reply.trigger}"</div>
                    <div className="text-sm text-gray-600 mt-1">{reply.response}</div>
                  </div>
                  <div className="flex items-center space-x-2 ml-3">
                    <button
                      onClick={() => handleToggleReply(reply.id)}
                      className={`p-1 rounded ${reply.active ? 'text-green-600' : 'text-gray-400'}`}
                    >
                      <Toggle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteReply(reply.id)}
                      className="p-1 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                  reply.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {reply.active ? 'Active' : 'Inactive'}
                </div>
              </div>
            ))}
          </div>
          
          {showAddForm ? (
            <div className="p-4 border border-indigo-200 rounded-lg bg-indigo-50">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Trigger keyword</label>
                  <input
                    type="text"
                    value={newTrigger}
                    onChange={(e) => setNewTrigger(e.target.value)}
                    placeholder="e.g., hello, thanks, meeting"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Auto reply message</label>
                  <textarea
                    value={newResponse}
                    onChange={(e) => setNewResponse(e.target.value)}
                    placeholder="Enter the automatic response..."
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    rows={2}
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleAddReply}
                    className="px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Add Reply
                  </button>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-3 py-2 text-gray-600 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full flex items-center justify-center space-x-2 p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Auto Reply</span>
            </button>
          )}
        </div>
        
        <div className="flex-shrink-0 pt-4 border-t">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Done
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AutoReplyScreen;
