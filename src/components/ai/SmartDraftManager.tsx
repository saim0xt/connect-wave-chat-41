
import React, { useState } from 'react';
import { Edit3, Clock, AlertCircle, Trash2, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

interface Draft {
  id: string;
  chatName: string;
  content: string;
  timestamp: string;
  urgency: 'low' | 'medium' | 'high';
  aiSuggestion?: string;
}

const SmartDraftManager: React.FC = () => {
  const [showDrafts, setShowDrafts] = useState(false);
  const [drafts, setDrafts] = useState<Draft[]>([
    {
      id: '1',
      chatName: 'Sarah Wilson',
      content: 'Hey! How are you doing? I wanted to ask about...',
      timestamp: '2 hours ago',
      urgency: 'medium',
      aiSuggestion: 'Consider completing this message - Sarah was active recently'
    },
    {
      id: '2',
      chatName: 'Work Team',
      content: 'The project deadline is approaching and we need to...',
      timestamp: '1 day ago',
      urgency: 'high',
      aiSuggestion: 'High priority: Team meeting is tomorrow, send ASAP'
    },
    {
      id: '3',
      chatName: 'Mom',
      content: 'Thanks for the birthday gift! I love',
      timestamp: '3 hours ago',
      urgency: 'low',
      aiSuggestion: 'Personal message - complete when convenient'
    }
  ]);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSendDraft = (draftId: string) => {
    console.log('Sending draft:', draftId);
    setDrafts(drafts.filter(d => d.id !== draftId));
  };

  const handleDeleteDraft = (draftId: string) => {
    setDrafts(drafts.filter(d => d.id !== draftId));
  };

  return (
    <Dialog open={showDrafts} onOpenChange={setShowDrafts}>
      <DialogTrigger asChild>
        <button className="relative p-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
          <Edit3 className="w-5 h-5" />
          {drafts.length > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">{drafts.length}</span>
            </div>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md h-[70vh] p-0 flex flex-col">
        <DialogHeader className="p-4 border-b flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Edit3 className="w-5 h-5 text-orange-500" />
            <span>Smart Drafts</span>
            <Badge variant="outline">{drafts.length}</Badge>
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {drafts.length === 0 ? (
              <div className="text-center py-8">
                <Edit3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No drafts saved</p>
              </div>
            ) : (
              drafts.map((draft) => (
                <div key={draft.id} className="border border-gray-200 rounded-lg p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-800">{draft.chatName}</span>
                      <Badge className={getUrgencyColor(draft.urgency)}>
                        {draft.urgency}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{draft.timestamp}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-2 rounded text-sm text-gray-700">
                    {draft.content}
                  </div>
                  
                  {draft.aiSuggestion && (
                    <div className="bg-blue-50 border border-blue-200 p-2 rounded flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-blue-700">{draft.aiSuggestion}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => handleDeleteDraft(draft.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleSendDraft(draft.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors flex items-center space-x-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default SmartDraftManager;
