
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageSquare, Send, Wand2, X } from 'lucide-react';
import { Chat } from '../../types/Message';

interface SmartReplyScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
}

const SmartReplyScreen: React.FC<SmartReplyScreenProps> = ({ isOpen, onClose, chat }) => {
  const [selectedReply, setSelectedReply] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const suggestedReplies = [
    "That sounds great! Let me know when you're free.",
    "Thanks for letting me know. I'll get back to you soon.",
    "I appreciate the update. Looking forward to it!",
    "Absolutely! I'm excited about this opportunity.",
    "I understand. Please keep me posted on any changes."
  ];

  const handleGenerateReplies = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const handleSendReply = () => {
    if (selectedReply) {
      console.log('Sending smart reply:', selectedReply);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[80vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <span>Smart Reply</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="text-sm text-gray-600">
            AI-generated reply suggestions for <span className="font-medium">{chat.name}</span>
          </div>
          
          <div className="space-y-3">
            {suggestedReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => setSelectedReply(reply)}
                className={`w-full text-left p-3 rounded-lg border transition-all hover:shadow-md ${
                  selectedReply === reply 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="text-sm">{reply}</p>
              </button>
            ))}
          </div>
          
          {isGenerating && (
            <div className="flex items-center justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-sm text-gray-600">Generating new replies...</span>
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0 flex space-x-3 pt-4 border-t">
          <button
            onClick={handleGenerateReplies}
            disabled={isGenerating}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors disabled:opacity-50"
          >
            <Wand2 className="w-4 h-4" />
            <span>Generate New</span>
          </button>
          <button
            onClick={handleSendReply}
            disabled={!selectedReply}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Send Reply</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SmartReplyScreen;
