import React, { useState } from 'react';
import { MessageCircle, Settings, Plus, Trash2, Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

interface AutoReply {
  id: string;
  trigger: string;
  response: string;
  mood: 'professional' | 'casual' | 'friendly' | 'urgent';
  isActive: boolean;
  usageCount: number;
}

const IntelligentAutoReplies: React.FC = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [autoReplies, setAutoReplies] = useState<AutoReply[]>([
    {
      id: '1',
      trigger: 'meeting',
      response: "I'm currently in a meeting. I'll get back to you shortly!",
      mood: 'professional',
      isActive: true,
      usageCount: 15
    },
    {
      id: '2',
      trigger: 'busy',
      response: "Hey! I'm a bit busy right now but will reply later 😊",
      mood: 'casual',
      isActive: true,
      usageCount: 8
    },
    {
      id: '3',
      trigger: 'urgent',
      response: "I see this is urgent. Let me prioritize this and get back to you ASAP.",
      mood: 'urgent',
      isActive: true,
      usageCount: 3
    },
    {
      id: '4',
      trigger: 'thanks',
      response: "You're very welcome! Happy to help anytime! 🎉",
      mood: 'friendly',
      isActive: false,
      usageCount: 12
    }
  ]);

  const [newReply, setNewReply] = useState({ trigger: '', response: '', mood: 'casual' as const });

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'professional': return 'bg-blue-100 text-blue-800';
      case 'casual': return 'bg-green-100 text-green-800';
      case 'friendly': return 'bg-purple-100 text-purple-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleToggleReply = (id: string) => {
    setAutoReplies(autoReplies.map(reply => 
      reply.id === id ? { ...reply, isActive: !reply.isActive } : reply
    ));
  };

  const handleDeleteReply = (id: string) => {
    setAutoReplies(autoReplies.filter(reply => reply.id !== id));
  };

  const handleAddReply = () => {
    if (newReply.trigger && newReply.response) {
      const reply: AutoReply = {
        id: Date.now().toString(),
        trigger: newReply.trigger,
        response: newReply.response,
        mood: newReply.mood,
        isActive: true,
        usageCount: 0
      };
      setAutoReplies([...autoReplies, reply]);
      setNewReply({ trigger: '', response: '', mood: 'casual' });
    }
  };

  return (
    <Dialog open={showSettings} onOpenChange={setShowSettings}>
      <DialogTrigger asChild>
        <button className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
          <MessageCircle className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md h-[80vh] p-0 flex flex-col">
        <DialogHeader className="p-4 border-b flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            <span>Auto-Reply Settings</span>
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {/* Add New Reply */}
            <div className="border border-gray-200 rounded-lg p-3 space-y-3">
              <h3 className="font-semibold text-gray-800 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add New Auto-Reply</span>
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trigger Keyword
                </label>
                <input
                  type="text"
                  value={newReply.trigger}
                  onChange={(e) => setNewReply({ ...newReply, trigger: e.target.value })}
                  placeholder="e.g., meeting, busy, urgent"
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Response Message
                </label>
                <textarea
                  value={newReply.response}
                  onChange={(e) => setNewReply({ ...newReply, response: e.target.value })}
                  placeholder="Your auto-reply message..."
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  rows={2}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mood/Tone
                </label>
                <select
                  value={newReply.mood}
                  onChange={(e) => setNewReply({ ...newReply, mood: e.target.value as any })}
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="casual">Casual</option>
                  <option value="professional">Professional</option>
                  <option value="friendly">Friendly</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              
              <button
                onClick={handleAddReply}
                disabled={!newReply.trigger || !newReply.response}
                className="w-full py-2 bg-indigo-500 text-white rounded font-medium hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Auto-Reply
              </button>
            </div>

            {/* Existing Auto-Replies */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Current Auto-Replies</h3>
              <div className="space-y-3">
                {autoReplies.map((reply) => (
                  <div key={reply.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {reply.trigger}
                        </Badge>
                        <Badge className={`text-xs ${getMoodColor(reply.mood)}`}>
                          {reply.mood}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Used {reply.usageCount}x</span>
                        <button
                          onClick={() => handleToggleReply(reply.id)}
                          className={`w-8 h-5 rounded-full transition-colors ${
                            reply.isActive ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                            reply.isActive ? 'translate-x-4' : 'translate-x-1'
                          } mt-1`} />
                        </button>
                        <button
                          onClick={() => handleDeleteReply(reply.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                      {reply.response}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default IntelligentAutoReplies;
