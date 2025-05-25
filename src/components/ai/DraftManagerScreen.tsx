
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Edit3, Send, Trash2, Clock } from 'lucide-react';
import { Chat } from '../../types/Message';

interface DraftManagerScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
}

const DraftManagerScreen: React.FC<DraftManagerScreenProps> = ({ isOpen, onClose, chat }) => {
  const [drafts, setDrafts] = useState([
    { id: 1, text: 'Hey, I wanted to follow up on our conversation about...', timestamp: new Date(Date.now() - 60 * 60 * 1000) },
    { id: 2, text: 'Thanks for the information. I\'ll review it and get back to you', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 3, text: 'Can we schedule a meeting for next week?', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  ]);
  const [selectedDraft, setSelectedDraft] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleEditDraft = (draft: any) => {
    setSelectedDraft(draft.id);
    setEditingText(draft.text);
  };

  const handleSaveDraft = () => {
    if (selectedDraft && editingText) {
      setDrafts(drafts.map(draft => 
        draft.id === selectedDraft 
          ? { ...draft, text: editingText, timestamp: new Date() }
          : draft
      ));
      setSelectedDraft(null);
      setEditingText('');
    }
  };

  const handleSendDraft = (draft: any) => {
    console.log('Sending draft:', draft.text);
    setDrafts(drafts.filter(d => d.id !== draft.id));
  };

  const handleDeleteDraft = (id: number) => {
    setDrafts(drafts.filter(draft => draft.id !== id));
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Edit3 className="w-5 h-5 text-pink-600" />
            <span>Draft Manager</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="text-sm text-gray-600">
            Manage drafts for <span className="font-medium">{chat.name}</span>
          </div>
          
          {drafts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Edit3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No drafts saved</p>
            </div>
          ) : (
            <div className="space-y-3">
              {drafts.map((draft) => (
                <div key={draft.id} className="border border-gray-200 rounded-lg p-3">
                  {selectedDraft === draft.id ? (
                    <div className="space-y-3">
                      <textarea
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSaveDraft}
                          className="px-3 py-2 bg-pink-600 text-white text-sm rounded-lg hover:bg-pink-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setSelectedDraft(null)}
                          className="px-3 py-2 text-gray-600 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm mb-2">{draft.text}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{formatTimestamp(draft.timestamp)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEditDraft(draft)}
                            className="p-1 text-gray-500 hover:text-pink-600 transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleSendDraft(draft)}
                            className="p-1 text-gray-500 hover:text-green-600 transition-colors"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteDraft(draft.id)}
                            className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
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

export default DraftManagerScreen;
