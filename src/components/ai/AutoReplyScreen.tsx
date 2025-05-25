
import React, { useState } from 'react';
import { Bot, Plus, Trash2, Clock, MessageCircle } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface AutoReplyScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

const AutoReplyScreen: React.FC<AutoReplyScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [newTrigger, setNewTrigger] = useState('');
  const [newReply, setNewReply] = useState('');
  const [replyRules, setReplyRules] = useState([
    { id: 1, trigger: 'hello', reply: 'Hi there! I\'ll get back to you soon.', active: true },
    { id: 2, trigger: 'meeting', reply: 'Thanks for the meeting request. I\'ll check my calendar.', active: true }
  ]);

  const addRule = () => {
    if (!newTrigger.trim() || !newReply.trim()) return;
    
    const rule = {
      id: Date.now(),
      trigger: newTrigger.trim().toLowerCase(),
      reply: newReply.trim(),
      active: true
    };
    
    setReplyRules([...replyRules, rule]);
    setNewTrigger('');
    setNewReply('');
  };

  const deleteRule = (id: number) => {
    setReplyRules(replyRules.filter(rule => rule.id !== id));
  };

  const toggleRule = (id: number) => {
    setReplyRules(replyRules.map(rule => 
      rule.id === id ? { ...rule, active: !rule.active } : rule
    ));
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Auto-Reply - ${chatName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Enable Toggle */}
        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
          <div>
            <h3 className="text-sm font-medium text-gray-900">Auto-Reply</h3>
            <p className="text-xs text-gray-600">Automatically respond to messages</p>
          </div>
          <button
            onClick={() => setIsEnabled(!isEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isEnabled ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isEnabled ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>

        {isEnabled && (
          <>
            {/* Add New Rule */}
            <div className="space-y-3 p-3 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900">Add New Rule</h4>
              <input
                type="text"
                value={newTrigger}
                onChange={(e) => setNewTrigger(e.target.value)}
                placeholder="Trigger word or phrase..."
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                value={newReply}
                onChange={(e) => setNewReply(e.target.value)}
                placeholder="Auto-reply message..."
                className="w-full p-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
              />
              <button
                onClick={addRule}
                disabled={!newTrigger.trim() || !newReply.trim()}
                className="w-full flex items-center justify-center space-x-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Rule</span>
              </button>
            </div>

            {/* Reply Rules */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-900">Reply Rules</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {replyRules.map((rule) => (
                  <div key={rule.id} className={`p-3 border rounded-lg ${rule.active ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-medium text-blue-600">"{rule.trigger}"</span>
                          <span className="text-xs text-gray-400">→</span>
                        </div>
                        <p className="text-xs text-gray-700">{rule.reply}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-2">
                        <button
                          onClick={() => toggleRule(rule.id)}
                          className={`w-8 h-4 rounded-full transition-colors ${
                            rule.active ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                            rule.active ? 'translate-x-4' : 'translate-x-0.5'
                          }`} />
                        </button>
                        <button
                          onClick={() => deleteRule(rule.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </CompactBottomSheet>
  );
};

export default AutoReplyScreen;
