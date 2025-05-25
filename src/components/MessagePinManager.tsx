
import React, { useState } from 'react';
import { Pin, X, Calendar, User, MoreVertical } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PinnedMessage {
  id: number;
  text: string;
  senderName: string;
  pinnedAt: string;
  pinnedBy: string;
  originalTime: string;
}

interface MessagePinManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  pinnedMessages: PinnedMessage[];
  onUnpinMessage: (messageId: number) => void;
  onJumpToMessage: (messageId: number) => void;
  currentUserRole: 'admin' | 'moderator' | 'member';
}

const MessagePinManager: React.FC<MessagePinManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  pinnedMessages: initialPinnedMessages,
  onUnpinMessage,
  onJumpToMessage,
  currentUserRole
}) => {
  const [pinnedMessages, setPinnedMessages] = useState<PinnedMessage[]>(initialPinnedMessages);

  const canUnpinMessage = currentUserRole === 'admin' || currentUserRole === 'moderator';

  const handleUnpinMessage = (messageId: number) => {
    setPinnedMessages(prev => prev.filter(msg => msg.id !== messageId));
    onUnpinMessage(messageId);
    console.log(`Message unpinned: ${messageId}`);
  };

  const handleJumpToMessage = (messageId: number) => {
    onJumpToMessage(messageId);
    onClose();
    console.log(`Jumping to message: ${messageId}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Pin className="w-5 h-5 text-blue-600" />
            <span>Pinned Messages - {groupName}</span>
          </DialogTitle>
          <DialogDescription>
            View and manage pinned messages in your group
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {pinnedMessages.length === 0 ? (
            <div className="text-center py-8">
              <Pin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No pinned messages yet</p>
              <p className="text-sm text-gray-400">Admins and moderators can pin important messages</p>
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto space-y-3">
              {pinnedMessages.map((message) => (
                <div key={message.id} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Pin className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-900">{message.senderName}</span>
                        <span className="text-sm text-blue-700">•</span>
                        <span className="text-sm text-blue-700">{message.originalTime}</span>
                      </div>
                      
                      <p className="text-gray-900 mb-3">{message.text}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>Pinned by {message.pinnedBy}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(message.pinnedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1 hover:bg-blue-100 rounded">
                          <MoreVertical className="w-4 h-4 text-blue-600" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleJumpToMessage(message.id)}>
                          Jump to Message
                        </DropdownMenuItem>
                        {canUnpinMessage && (
                          <DropdownMenuItem 
                            onClick={() => handleUnpinMessage(message.id)}
                            className="text-red-600"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Unpin Message
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MessagePinManager;
