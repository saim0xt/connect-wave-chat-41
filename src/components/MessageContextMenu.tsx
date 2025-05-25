
import React, { useState } from 'react';
import { Reply, Forward, Star, Edit3, Trash2, Copy, Heart, ThumbsUp, Laugh, Angry, Zap, MoreHorizontal, Clock, Globe, Bot, MessageSquare } from 'lucide-react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from "@/components/ui/context-menu";
import { Message, MessageReactions } from '../types/Message';

interface MessageContextMenuProps {
  message: Message;
  children: React.ReactNode;
  onReply: (message: Message) => void;
  onForward: (messageId: number) => void;
  onEdit: (messageId: number, currentText: string) => void;
  onDelete: (messageId: number) => void;
  onDeleteForEveryone: (messageId: number) => void;
  onStar: (messageId: number) => void;
  onCopy: (text: string) => void;
  onReact: (messageId: number, reaction: keyof MessageReactions) => void;
  onBump: (messageId: number) => void;
}

const MessageContextMenu: React.FC<MessageContextMenuProps> = ({
  message,
  children,
  onReply,
  onForward,
  onEdit,
  onDelete,
  onDeleteForEveryone,
  onStar,
  onCopy,
  onReact,
  onBump
}) => {
  const [showAIFeatures, setShowAIFeatures] = useState(false);

  const reactionEmojis = [
    { key: 'heart', emoji: '❤️', icon: Heart },
    { key: 'thumbsUp', emoji: '👍', icon: ThumbsUp },
    { key: 'laugh', emoji: '😂', icon: Laugh },
    { key: 'angry', emoji: '😠', icon: Angry }
  ];

  const handleAIAction = (action: string) => {
    console.log(`AI Action: ${action} for message:`, message.text);
    // TODO: Implement AI actions when backend is ready
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        {/* Quick Reactions */}
        <div className="flex justify-center space-x-2 p-2 border-b">
          {reactionEmojis.map(({ key, emoji }) => (
            <button
              key={key}
              onClick={() => onReact(message.id, key as keyof MessageReactions)}
              className="text-lg hover:bg-gray-100 rounded-full p-1 transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>

        <ContextMenuItem onClick={() => onReply(message)}>
          <Reply className="w-4 h-4 mr-2" />
          Reply
        </ContextMenuItem>

        <ContextMenuItem onClick={() => onForward(message.id)}>
          <Forward className="w-4 h-4 mr-2" />
          Forward
        </ContextMenuItem>

        <ContextMenuItem onClick={() => onCopy(message.text)}>
          <Copy className="w-4 h-4 mr-2" />
          Copy
        </ContextMenuItem>

        <ContextMenuItem onClick={() => onStar(message.id)}>
          <Star className={`w-4 h-4 mr-2 ${message.starred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
          {message.starred ? 'Unstar' : 'Star'}
        </ContextMenuItem>

        <ContextMenuItem onClick={() => onBump(message.id)}>
          <Zap className="w-4 h-4 mr-2" />
          Bump
        </ContextMenuItem>

        <ContextMenuSeparator />

        {/* AI Features Sub-menu */}
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Zap className="w-4 h-4 mr-2 text-purple-500" />
            AI Tools
          </ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-48">
            <ContextMenuItem onClick={() => handleAIAction('smart-reply')}>
              <MessageSquare className="w-4 h-4 mr-2 text-blue-500" />
              Smart Reply
            </ContextMenuItem>
            <ContextMenuItem onClick={() => handleAIAction('schedule')}>
              <Clock className="w-4 h-4 mr-2 text-green-500" />
              Schedule Send
            </ContextMenuItem>
            <ContextMenuItem onClick={() => handleAIAction('translate')}>
              <Globe className="w-4 h-4 mr-2 text-orange-500" />
              Translate
            </ContextMenuItem>
            <ContextMenuItem onClick={() => handleAIAction('auto-reply')}>
              <Bot className="w-4 h-4 mr-2 text-indigo-500" />
              Auto Reply
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem onClick={() => handleAIAction('improve-tone')}>
              <Edit3 className="w-4 h-4 mr-2 text-pink-500" />
              Improve Tone
            </ContextMenuItem>
            <ContextMenuItem onClick={() => handleAIAction('summarize')}>
              <MessageSquare className="w-4 h-4 mr-2 text-teal-500" />
              Summarize
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>

        <ContextMenuSeparator />

        {message.sender === 'me' && !message.deleted && (
          <ContextMenuItem onClick={() => onEdit(message.id, message.text)}>
            <Edit3 className="w-4 h-4 mr-2" />
            Edit
          </ContextMenuItem>
        )}

        {message.sender === 'me' && (
          <>
            <ContextMenuItem onClick={() => onDelete(message.id)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete for me
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onDeleteForEveryone(message.id)}>
              <Trash2 className="w-4 h-4 mr-2 text-red-500" />
              Delete for everyone
            </ContextMenuItem>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default MessageContextMenu;
