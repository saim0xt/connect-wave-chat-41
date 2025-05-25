
import React, { useState } from 'react';
import { Bot, Plus, Trash2, Edit3, Save, X, MessageSquare } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface AutoReplyScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

interface AutoReplyRule {
  id: string;
  trigger: string;
  response: string;
  isActive: boolean;
  type: 'keyword' | 'exact' | 'contains';
}

const AutoReplyScreen: React.FC<AutoReplyScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [newTrigger, setNewTrigger] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const [newType, setNewType] = useState<'keyword' | 'exact' | 'contains'>('contains');
  const [editingRule, setEditingRule] = useState<string | null>(null);
  const [rules, setRules] = useState<AutoReplyRule[]>([
    {
      id: '1',
      trigger: 'hello',
      response: 'Hi there! I\'m currently away but I\'ll get back to you soon.',
      isActive: true,
      type: 'contains'
    },
    {
      id: '2',
      trigger: 'urgent',
      response: 'I see this is urgent. I\'ll respond as soon as possible.',
      isActive: true,
      type: 'contains'
    }
  ]);

  const predefinedRules = [
    { trigger: 'hello', response: 'Hi! Thanks for your message. I\'ll get back to you soon.', type: 'contains' as const },
    { trigger: 'thanks', response: 'You\'re welcome! 😊', type: 'contains' as const },
    { trigger: 'urgent', response: 'I understand this is urgent. I\'ll prioritize your message.', type: 'contains' as const },
    { trigger: 'meeting', response: 'Regarding meetings, please check my calendar and suggest a time.', type: 'contains' as const },
    { trigger: 'question', response: 'I\'ll answer your question when I\'m back online.', type: 'contains' as const }
  ];

  const addRule = () => {
    if (!newTrigger.trim() || !newResponse.trim()) return;

    const newRule: AutoReplyRule = {
      id: Date.now().toString(),
      trigger: newTrigger.trim().toLowerCase(),
      response: newResponse.trim(),
      isActive: true,
      type: newType
    };

    setRules(prev => [...prev, newRule]);
    setNewTrigger('');
    setNewResponse('');
    console.log('Auto-reply rule added:', newRule);
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(rule => rule.id !== id));
  };

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(rule => 
      rule.id === id ? { ...rule, isActive: !rule.isActive } : rule
    ));
  };

  const startEditing = (rule: AutoReplyRule) => {
    setEditingRule(rule.id);
    setNewTrigger(rule.trigger);
    setNewResponse(rule.response);
    setNewType(rule.type);
  };

  const saveEdit = () => {
    if (!newTrigger.trim() || !newResponse.trim() || !editingRule) return;

    setRules(prev => prev.map(rule => 
      rule.id === editingRule 
        ? { 
            ...rule, 
            trigger: newTrigger.trim().toLowerCase(), 
            response: newResponse.trim(),
            type: newType
          } 
        : rule
    ));
    
    setEditingRule(null);
    setNewTrigger('');
    setNewResponse('');
  };

  const cancelEdit = () => {
    setEditingRule(null);
    setNewTrigger('');
    setNewResponse('');
  };

  const addPredefinedRule = (predefinedRule: any) => {
    const newRule: AutoReplyRule = {
      id: Date.now().toString(),
      trigger: predefinedRule.trigger,
      response: predefinedRule.response,
      isActive: true,
      type: predefinedRule.type
    };

    setRules(prev => [...prev, newRule]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Bot className="w-6 h-6 text-indigo-600" />
            <span>Auto-Reply Settings - {chatName}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Master Toggle */}
          <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg">
            <div>
              <h3 className="font-semibold text-indigo-900">Auto-Reply Status</h3>
              <p className="text-sm text-indigo-700">Automatically respond to incoming messages</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isEnabled}
                onChange={(e) => setIsEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {isEnabled && (
            <>
              {/* Quick Add Predefined Rules */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Quick Add Common Rules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {predefinedRules.map((rule, index) => (
                    <button
                      key={index}
                      onClick={() => addPredefinedRule(rule)}
                      className="p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-sm">When message contains "{rule.trigger}"</div>
                      <div className="text-xs text-gray-600 mt-1">{rule.response}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add/Edit Rule Form */}
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900">
                  {editingRule ? 'Edit Rule' : 'Add New Rule'}
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Trigger Type</label>
                    <select
                      value={newType}
                      onChange={(e) => setNewType(e.target.value as 'keyword' | 'exact' | 'contains')}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="contains">Contains word/phrase</option>
                      <option value="exact">Exact match</option>
                      <option value="keyword">Keyword match</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Trigger</label>
                    <input
                      type="text"
                      value={newTrigger}
                      onChange={(e) => setNewTrigger(e.target.value)}
                      placeholder="e.g., hello, urgent, meeting"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Auto-Reply Message</label>
                    <textarea
                      value={newResponse}
                      onChange={(e) => setNewResponse(e.target.value)}
                      placeholder="Your automatic response..."
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div className="flex space-x-2">
                    {editingRule ? (
                      <>
                        <button
                          onClick={saveEdit}
                          disabled={!newTrigger.trim() || !newResponse.trim()}
                          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Changes</span>
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={addRule}
                        disabled={!newTrigger.trim() || !newResponse.trim()}
                        className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Rule</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Rules List */}
              {rules.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Active Rules</h3>
                  <div className="space-y-2">
                    {rules.map((rule) => (
                      <div key={rule.id} className={`p-4 border rounded-lg ${rule.isActive ? 'bg-white' : 'bg-gray-50 opacity-75'}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded">
                                {rule.type}
                              </span>
                              <span className="font-medium">"{rule.trigger}"</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{rule.response}</p>
                            <label className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={rule.isActive}
                                onChange={() => toggleRule(rule.id)}
                                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                              />
                              <span className="text-sm text-gray-700">Active</span>
                            </label>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => startEditing(rule)}
                              className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteRule(rule.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AutoReplyScreen;
